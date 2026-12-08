"use strict"

const helpers = module.exports = {}

let generateHelper = type => {
    return input => ({ [type]: input })
}

// Types taking their content as the only argument
;[
    "h1", "h2", "h3", "h4", "h5", "h6"
  , "p", "blockquote"
  , "ul", "ol", "taskLists"
  , "text", "bold", "italic", "strike", "underline"
].forEach(type => {
    helpers[type] = generateHelper(type)
})

helpers.hr = () => ({ hr: "" })

helpers.img = (source, title, alt) => ({
    img: { source, title: title || "", alt: alt || "" }
})

helpers.link = (title, source) => ({
    link: { title, source }
})

helpers.code = (language, content) => ({
    code: { language, content }
})

helpers.table = (headers, rows, options) => ({
    table: Object.assign({}, options, { headers, rows })
})
