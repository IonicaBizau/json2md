## Documentation

You can see below the API reference of this module.

### `isPrimitive(data)` <sup><small><kbd>function</kbd></small></sup>

Checks if the input is a value that is rendered as it is (string, number or boolean).

#### Params
- **\*** `data`: The input value.

#### Return
- **Boolean** `true` if the value is a string, a number or a boolean.

### `joinBlocks(items)` <sup><small><kbd>function</kbd></small></sup>

Joins the converted items, making sure there is at most one empty line between two consecutive items.

#### Params
- **Array** `items`: The converted items.

#### Return
- **String** The joined result.

### `json2md(data, prefix)` <sup><small><kbd>function</kbd></small></sup>

Converts a JSON input to markdown.

**Supported elements**

| Type         | Element            | Data                                                                                                                     | Example                                                                                                                                          |
|--------------|--------------------|--------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------|
| `h1`         | Heading 1          | The heading text as string.                                                                                              | `{ h1: "heading 1" }`                                                                                                                            |
| `h2`         | Heading 2          | The heading text as string.                                                                                              | `{ h2: "heading 2" }`                                                                                                                            |
| `h3`         | Heading 3          | The heading text as string.                                                                                              | `{ h3: "heading 3" }`                                                                                                                            |
| `h4`         | Heading 4          | The heading text as string.                                                                                              | `{ h4: "heading 4" }`                                                                                                                            |
| `h5`         | Heading 5          | The heading text as string.                                                                                              | `{ h5: "heading 5" }`                                                                                                                            |
| `h6`         | Heading 6          | The heading text as string.                                                                                              | `{ h6: "heading 6" }`                                                                                                                            |
| `p`          | Paragraphs         | The paragraph text as string or array (multiple paragraphs).                                                             | `{ p: "Hello World"}` or multiple paragraphs: `{ p: ["Hello", "World"] }`                                                                        |
| `blockquote` | Blockquote         | The blockquote as string or array (multiple blockquotes)                                                                 | `{ blockquote: "Hello World"}` or multiple blockquotes: `{ blockquote: ["Hello", "World"] }`                                                     |
| `img`        | Image              | An object or an array of objects containing the `title`, `source` and `alt`  fields.                                     | `{ img: { title: "My image title", source: "http://example.com/image.png", alt: "My image alt" } }`                                              |
| `ul`         | Unordered list     | An array of strings or lists representing the items.                                                                     | `{ ul: ["item 1", "item 2"] }`                                                                                                                   |
| `ol`         | Ordered list       | An array of strings or lists representing the items.                                                                     | `{ ol: ["item 1", "item 2"] }`                                                                                                                   |
| `hr`         | Separator          | None                                                                                                                     | `{ hr: "" }`                                                                                                                                     |
| `code`       | Code block element | An object containing the `language` (`String`) and `content` (`Array` or `String`)  fields.                              | `{ code: { "language": "html", "content": "<script src='dummy.js'></script>" } }`                                                                |
| `table`      | Table              | An object containing the `headers` (`Array` of `String`s) and `rows` (`Array` of `Array`s or `Object`s).                 | `{ table: { headers: ["a", "b"], rows: [{ a: "col1", b: "col2" }] } }` or `{ table: { headers: ["a", "b"], rows: [["col1", "col2"]] } }`         |
| `link`       | Link               | An object containing the `title` and the `source` fields.                                                                | `{ title: 'hello', source: 'https://ionicabizau.net' }`                                                                                          |
| `text`       | Rich text          | A string, an inline element or an array of them, rendered on a single line.                                              | `{ text: ["This is ", { bold: "rich" }, " text"] }`                                                                                              |
| `bold`       | Bold text          | A string, an inline element or an array of them.                                                                         | `{ bold: "bold text" }`                                                                                                                          |
| `italic`     | Italic text        | A string, an inline element or an array of them.                                                                         | `{ italic: { bold: "bold and italic text" } }`                                                                                                   |
| `strike`     | Strikethrough text | A string, an inline element or an array of them.                                                                         | `{ strike: "deleted text" }`                                                                                                                     |
| `underline`  | Underlined text    | A string, an inline element or an array of them.                                                                         | `{ underline: "underlined text" }`                                                                                                               |

You can extend the `json2md.converters` object to support your custom types.

```js
json2md.converters.sayHello = function (input, json2md) {
   return "Hello " + input + "!"
}
```

Then you can use it:

```js
json2md({ sayHello: "World" })
// => "Hello World!"
```

The `json2md.helpers` object contains functions which create the input objects for the built-in types:

```js
const { h1, p, code } = json2md.helpers
json2md([
    h1("JSON To Markdown")
  , p("Hello World")
  , code("js", "sum(1, 2)")
])
```

#### Params
- **Array|Object|String** `data`: The input JSON data.
- **String** `prefix`: A snippet to add before each line.

#### Return
- **String** The generated markdown result.

### async <sup><small><kbd>value</kbd></small></sup>

#### Params
- **Array|Object|String** `data`: The input JSON data.
- **String** `prefix`: A snippet to add before each line.

#### Return
- **Promise.\<String, Error>** The generated markdown result.

