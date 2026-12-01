-- Numbers sections, labels theorem-like blocks, proofs, exercises and projects,
-- resolves @id cross-references, and selects subsets. Shared by the PDF and web builds.
--
-- Metadata: refindex (path to refs.json), included (file ids in this output),
-- select ("all", "exercises" or a comma-separated list of block ids).

local KINDS = {
  theorem = "Theorem", lemma = "Lemma", corollary = "Corollary",
  proposition = "Proposition", definition = "Definition", axiom = "Axiom",
}
local LEVEL_MARK = { routine = "◦", idea = "•", explore = "★" }

local is_latex = FORMAT:match("latex") ~= nil
local refs, included, select = {}, {}, "all"

local function md_inlines(s)
  local blocks = pandoc.read(s, "markdown").blocks
  if #blocks == 0 then return pandoc.Inlines({}) end
  return blocks[1].content
end

local function star()
  if is_latex then return pandoc.RawInline("latex", "\\symstar{}") end
  return pandoc.Str("★")
end

local function mark(level)
  if level == "explore" then return star() end
  return pandoc.Str(LEVEL_MARK[level] or "•")
end

local function prepend(div, inlines)
  local first = div.content[1]
  if first and (first.t == "Para" or first.t == "Plain") then
    local new = pandoc.Inlines(inlines)
    new:insert(pandoc.Space())
    new:extend(first.content)
    first.content = new
  else
    div.content:insert(1, pandoc.Para(inlines))
  end
end

local function meta(m)
  if m.refindex then
    local f = assert(io.open(pandoc.utils.stringify(m.refindex)))
    refs = pandoc.json.decode(f:read("a"))
    f:close()
  end
  if m.included then
    for _, v in ipairs(m.included) do included[pandoc.utils.stringify(v)] = true end
  end
  if m.select then select = pandoc.utils.stringify(m.select) end
end

local function header(h)
  local num = h.identifier:match("^sec%-(.+)$")
  if num then
    local c = pandoc.Inlines({ pandoc.Str(num), pandoc.Space() })
    c:extend(h.content)
    h.content = c
  end
  return h
end

local function div(d)
  local cls = d.classes[1]
  local num = d.identifier:match("^%a+%-(.+)$")
  local title = d.attributes.title
  if KINDS[cls] then
    local label = KINDS[cls] .. " " .. num
    local inl = pandoc.Inlines({ pandoc.Str(label) })
    if title then
      inl:insert(pandoc.Space())
      inl:insert(pandoc.Str("("))
      inl:extend(md_inlines(title))
      inl:insert(pandoc.Str(")"))
    end
    inl:insert(pandoc.Str("."))
    prepend(d, { pandoc.Strong(inl) })
  elseif cls == "proof" then
    local label = (title or "Proof") .. "."
    prepend(d, { pandoc.Emph(md_inlines(label)) })
    local qed = is_latex and pandoc.RawInline("latex", "\\ensuremath{\\blacksquare}")
      or pandoc.Span({ pandoc.Str("∎") }, { class = "qed" })
    local last = d.content[#d.content]
    if last.t == "Para" or last.t == "Plain" then
      last.content:insert(pandoc.Space())
      last.content:insert(qed)
    else
      local fill = is_latex and pandoc.RawInline("latex", "\\hfill") or pandoc.Str("")
      d.content:insert(pandoc.Para({ fill, qed }))
    end
  elseif cls == "exercise" then
    prepend(d, { pandoc.Str(num), pandoc.Space(), mark(d.attributes.level) })
  elseif cls == "project" then
    local inl = pandoc.Inlines({ pandoc.Str("P" .. num) })
    if title then
      inl:insert(pandoc.Space())
      inl:extend(md_inlines(title))
    end
    inl:insert(pandoc.Str("."))
    prepend(d, { pandoc.Strong(inl) })
  end
  return d
end

local function cite(c)
  local out = pandoc.Inlines({})
  for i, citation in ipairs(c.citations) do
    local r = refs[citation.id]
    if not r then return nil end
    if i > 1 then out:extend({ pandoc.Str(","), pandoc.Space() }) end
    local text = citation.mode == "SuppressAuthor" and r.num or r.label
    if included[r.file] then
      out:insert(pandoc.Link(pandoc.Inlines(text), "#" .. citation.id, "", { ref = citation.id, file = r.file }))
    else
      out:insert(pandoc.Span(pandoc.Inlines(text), { ref = citation.id, file = r.file }))
    end
  end
  return out
end

local function str(s)
  if is_latex and s.text:find("★") then
    local out = pandoc.Inlines({})
    for piece, sep in (s.text .. "★"):gmatch("([^★]*)(★?)") do
      if piece ~= "" then out:insert(pandoc.Str(piece)) end
      if sep ~= "" then out:insert(star()) end
    end
    out:remove(#out)
    return out
  end
end

local function image(img)
  if not is_latex then img.src = img.src:gsub("%.pdf$", ".svg") end
  return img
end

local SELECTABLE = { exercise = true, project = true }

local function doc(d)
  if select == "all" then return d end
  local wanted
  if select ~= "exercises" then
    wanted = {}
    for id in select:gmatch("[^,%s]+") do wanted[id] = true end
  end
  local keep, h1, h2 = pandoc.Blocks({}), nil, nil
  for _, b in ipairs(d.blocks) do
    if b.t == "Header" and b.level == 1 then
      h1, h2 = b, nil
    elseif b.t == "Header" and b.level == 2 then
      h2 = b
    elseif b.t == "Div" and ((wanted and wanted[b.identifier]) or (not wanted and SELECTABLE[b.classes[1]])) then
      if h1 then keep:insert(h1) end
      if h2 then keep:insert(h2) end
      h1, h2 = nil, nil
      keep:insert(b)
    end
  end
  d.blocks = keep
  return d
end

return {
  { Meta = meta },
  { Header = header, Cite = cite, Str = str, Image = image },
  { Div = div },
  { Pandoc = doc },
}
