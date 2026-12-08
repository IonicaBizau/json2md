// Dependencies
var json2md = require("../lib"),
    tester = require("tester");

tester.describe("json2md", test => {
    // Headings
    test.it("should support headings", function(cb) {
        test.expect(json2md({
            h1: "Heading 1"
        })).toBe("# Heading 1\n");
        test.expect(json2md({
            h2: "Heading 2"
        })).toBe("## Heading 2\n");
        test.expect(json2md({
            h3: "Heading 3"
        })).toBe("### Heading 3\n");
        test.expect(json2md({
            h4: "Heading 4"
        })).toBe("#### Heading 4\n");
        test.expect(json2md({
            h5: "Heading 5"
        })).toBe("##### Heading 5\n");
        test.expect(json2md({
            h6: "Heading 6"
        })).toBe("###### Heading 6\n");
        cb();
    });

    // Blockquote
    test.it("should support blockquotes", function(cb) {
        test.expect(json2md({
            blockquote: "Some content"
        })).toBe("> Some content\n");
        cb();
    });

    // Images
    test.it("should support images", function(cb) {
        test.expect(json2md({
            img: {
                source: "source",
                title: "title",
                alt: 'alt',
            }
        })).toBe('![alt](source "title")\n');
        cb();
    });

    // Image array
    test.it("should support an array of images", function(cb) {
        test.expect(json2md({
            img:[{
                source: "source",
                title: "title",
                alt: 'alt',
            }, {
                source: "sauce",
                title: "heading",
                alt: 'salt',
            }]
        })).toBe([
            '![alt](source "title")',
            '',
            '![salt](sauce "heading")',
            '',
            '',
        ].join('\n'));
        cb();
    });

    // Links
    test.it("should support links", function(cb) {
        test.expect(json2md({
            link: {
                source: "source",
                title: "title"
            }
        })).toBe("[title](source)\n");
        cb();
    });

    // Horizontal rule
    test.it("should support horizontal rule", function(cb) {
        test.expect(json2md({
            hr: ''
        })).toBe("---\n");
        cb();
    });

    // Unordered lists
    test.it("should support unordered lists", function(cb) {
        test.expect(json2md({
            ul: [
                "item 1", "item 2"
            ]
        })).toBe("\n - item 1\n - item 2\n");
        cb();
    });

    test.it("should support unordered lists with emphasis format", function(cb) {
        test.expect(json2md({
            ul: [
                "<em>item 1</em>", "<bold>item 2</bold>"
            ]
        })).toBe("\n - *item 1*\n - **item 2**\n");
        cb();
    });

    // Ordered lists
    test.it("should support ordered lists", function(cb) {
        test.expect(json2md({
            ol: [
                "item 1", "item 2"
            ]
        })).toBe("\n 1. item 1\n 2. item 2\n");
        cb();
    });

    // task lists
    test.it("should support task lists", function(cb) {
        test.expect(json2md({
            taskLists: [
                { title: "item 1" }, { title: "item 2", isDone: true }, "item 3"
            ]
        })).toBe("\n - [ ] item 1\n - [x] item 2\n - [ ] item 3\n");
        cb();
    });

    // Code blocks
    test.it("should support code blocks", function(cb) {
        test.expect(json2md({
            code: {
                language: "js",
                content: [
                    "function sum (a, b) {",
                    "   return a + b;",
                    "}",
                    "sum(1, 2);"
                ]
            }
        })).toBe("```js\nfunction sum (a, b) {\n   return a + b;\n}\nsum(1, 2);\n```\n");
        cb();
    });

    // Paragraphs
    test.it("should support paragraphs", function(cb) {
        test.expect(json2md({
            p: [
                "Two", "Paragraphs"
            ]
        })).toBe("\nTwo\n\nParagraphs\n");
        cb();
    });

    test.it("should support paragraphs with bold text", function(cb) {
        test.expect(json2md({
            p: [
                "Two <bold>more words</bold>", "in this paragraph, <strong>right?</strong>"
            ]
        })).toBe("\nTwo **more words**\n\nin this paragraph, **right?**\n");
        cb();
    });

    test.it("should support paragraphs with underline", function(cb) {
        test.expect(json2md({
            p: [
                "Two <u>more words</u>", "in this paragraph, <u>right?</u>"
            ]
        })).toBe("\nTwo _more words_\n\nin this paragraph, _right?_\n");
        cb();
    });

    test.it("should support paragraphs with strikethrough", function(cb) {
        test.expect(json2md({
            p: [
                "Two <strike>more words</strike>", "in this paragraph, <strike>right?</strike>"
            ]
        })).toBe("\nTwo ~~more words~~\n\nin this paragraph, ~~right?~~\n");
        cb();
    });

    // Custom converters
    test.it("should support custom types", function(cb) {
        json2md.converters.sayHello = function(input, json2md) {
            return "Hello " + input + "!";
        };
        test.expect(json2md({
            sayHello: "World"
        })).toBe("Hello World!\n")
        cb();
    });

    // Code blocks in lists
    test.it("should correctly indent code blocks in lists", function(cb) {
        test.expect(json2md({
            ol: [
                [
                    "Copy the code below:", {
                        code: {
                            language: "js",
                            content: [
                                "function sum (a, b) {",
                                "   return a + b;",
                                "}",
                                "sum(1, 2);"
                            ]
                        }
                    }
                ]
            ]
        })).toBe(`
 1. Copy the code below:
    \`\`\`js
    function sum (a, b) {
       return a + b;
    }
    sum(1, 2);
    \`\`\`
`);
        cb();
    });

    test.it("should correctly indent code blocks in unordered lists", function(cb) {
        test.expect(json2md({
            ul: [
                [
                    "Copy the code below:", {
                        code: {
                            language: "js",
                            content: [
                                "function sum (a, b) {", "   return a + b;", "}", "sum(1, 2);"
                            ]
                        }
                    }
                ]
            ]
        })).toBe(`
 - Copy the code below:
    \`\`\`js
    function sum (a, b) {
       return a + b;
    }
    sum(1, 2);
    \`\`\`
`);
        cb();
    });

    test.it("should work when input is number", function(cb) {
        test.expect(json2md({
            blockquote: 123
        })).toBe("> 123\n");
        cb();
    });

    test.it("should support tables, rows is objects", function(cb) {
        test.expect(json2md({
            table: {
                headers: ["a", "b"],
                rows: [{
                    a: "col1",
                    b: "col2"
                }, {
                    a: "col1",
                    b: "col2 very long"
                }]
            }
        })).toBe("| a   | b   |\n| --- | --- |\n| col1 | col2 |\n| col1 | col2 very long |\n");
        cb();
    })

    test.it("should support tables, rows is arrays", function(cb) {
        test.expect(json2md({
            table: {
                headers: ["a", "b"],
                rows: [
                    ["col1", "col2"],
                    ["col1", "col2"]
                ]
            }
        })).toBe("| a   | b   |\n| --- | --- |\n| col1 | col2 |\n| col1 | col2 |\n");
        cb();
    })

    test.it("should support tables aligns", function(cb) {
        test.expect(json2md({
            table: {
                headers: ["a", "b", "c", "d"],
                rows: [
                    ["col1", "col2", "col3", "col4"]
                ],
                aligns: ["", "center", "left", "right"],
            }
        })).toBe("| a   |   b   | c    |    d |\n| --- | :---: | :--- | ---: |\n| col1 | col2 | col3 | col4 |\n");
        cb();
    })

    test.it("should support tables and match column name length with dashes", function(cb) {
        test.expect(json2md({
            table: {
                headers: ["name", "amount", "somesuperlongword", "a"],
                rows: [
                    ["col1", "col2", "col3", "col4"]
                ],
                aligns: ["", "center", "left", "right"],
            }
        })).toBe("| name | amount | somesuperlongword |    a |\n| ---- | :----: | :---------------- | ---: |\n| col1 | col2 | col3 | col4 |\n");
        cb();
    })

    test.it("should support tables and escape any \"|\"'s", function(cb) {
        test.expect(json2md({
            table: {
                headers: ["a", "b"],
                rows: [
                    ["col|1|2", "col\\|3\\|4"]
                ]
            }
        })).toBe("| a   | b   |\n| --- | --- |\n| col\\|1\\|2 | col\\|3\\|4 |\n");
        cb();
    })

    test.it("should support pretty tables, rows is objects", function(cb) {
        test.expect(json2md({
            table: {
                pretty: true,
                headers: ["a", "b"],
                rows: [{
                    a: 1000,
                    b: "col2"
                }, {
                    a: 1000,
                    b: "col2 very long"
                }]
            }
        })).toBe(`| a    | b              |
| ---- | -------------- |
| 1000 | col2           |
| 1000 | col2 very long |
`);
        cb();
    })

    test.it("should support pretty tables, rows is array", function(cb) {
        test.expect(json2md({
            table: {
                pretty: true,
                headers: ["a", "b"],
                rows: [
                    ["col1", "col2"],
                    ["col1", "col2 very long"]
                ]
            }
        })).toBe(`| a    | b              |
| ---- | -------------- |
| col1 | col2           |
| col1 | col2 very long |
`);
        cb();
    })

    test.it("should support pretty tables aligns", function(cb) {
        test.expect(json2md({
            table: {
                pretty: true,
                aligns: ['left', 'right'],
                headers: ["a", "b"],
                rows: [
                    ["col1", "col2"],
                    ["col1", "col2 very long"]
                ]
            }
        })).toBe(`| a    |              b |
| :--- | -------------: |
| col1 |           col2 |
| col1 | col2 very long |
`);
        cb();
    })

    test.it("should support several top-level object keys",
    	function(cb) {
			json2md.converters.sayHello = function(input, json2md) {
				return "Hello " + input + "!";
			};
			test.expect(json2md({
				sayHello: "World",
				h1: "Hello Friends!"
			})).toBe("Hello World!\n# Hello Friends!\n")
			cb();
    	}
    );

    test.it("should support tables with links", function(cb) {
        test.expect(json2md({
            table: {
                headers: ["a", "b"],
                rows: [
                    {
                        a: {
                            link: {
                                title: "aTitle",
                                source: "http://www.example.com"
                            }
                        },
                        b: "col2"
                    }
                ],
            }
        })).toBe('| a   | b   |\n| --- | --- |\n| [aTitle](http://www.example.com) | col2 |\n');
        cb();
    })

    test.it("should support boolean values in tables", function(cb) {
        test.expect(json2md({
            table: {
                pretty: true,
                headers: ["id", "name", "active"],
                rows: [
                    { id: 1, name: "token-0123456789", active: false },
                    { id: 2, name: "token-9876543210", active: true }
                ]
            }
        })).toBe(`| id  | name             | active |
| --- | ---------------- | ------ |
| 1   | token-0123456789 | false  |
| 2   | token-9876543210 | true   |
`);
        cb();
    })

    test.it("should support boolean values", function(cb) {
        test.expect(json2md({ p: false })).toBe("\nfalse\n");
        test.expect(json2md(true)).toBe("true");
        cb();
    })

    test.it("should add a single newline between headers and ordered lists", function(cb) {
        test.expect(json2md([
            { h1: "Heading 1" },
            { ol: ["item 1", "item 2"] }
        ])).toBe("# Heading 1\n\n 1. item 1\n 2. item 2\n");
        cb();
    })

    test.it("should add a single empty line between headers and paragraphs", function(cb) {
        test.expect(json2md([
            { h2: "Title" },
            { p: "Paragraph" },
            { p: "Another paragraph" }
        ])).toBe("## Title\n\nParagraph\n\nAnother paragraph\n");
        cb();
    })

    test.it("should keep the empty lines inside blockquotes and lists", function(cb) {
        test.expect(json2md({
            blockquote: [{ h1: "Heading" }, { ul: ["item"] }]
        })).toBe("> # Heading\n> \n>  - item\n> \n");
        cb();
    })

    test.it("should not add empty lines after list items which are objects", function(cb) {
        test.expect(json2md([
            { h2: "Category" },
            { ul: [{ link: { title: "a", source: "a.md" } }, { link: { title: "b", source: "b.md" } }] }
        ])).toBe("## Category\n\n - [a](a.md)\n - [b](b.md)\n");
        cb();
    })

    test.it("should support rich text", function(cb) {
        test.expect(json2md({
            text: [
                "This is what ", { italic: { bold: "rich" } }, " text should ",
                "look ", { strike: { bold: "like" } }
            ]
        })).toBe("This is what ***rich*** text should look ~~**like**~~\n");
        test.expect(json2md({
            text: ["Some ", { underline: "underlined" }, " and ", { link: { title: "linked", source: "https://example.com" } }, " text"]
        })).toBe("Some _underlined_ and [linked](https://example.com) text\n");
        cb();
    })

    test.it("should support rich text in lists and tables", function(cb) {
        test.expect(json2md({
            ul: [{ text: ["a ", { bold: "b" }] }]
        })).toBe("\n - a **b**\n");
        test.expect(json2md({
            table: {
                headers: ["a"],
                rows: [[{ text: ["x ", { italic: "y" }] }]]
            }
        })).toBe("| a   |\n| --- |\n| x *y* |\n");
        cb();
    })

    test.it("should provide helpers to create the input", function(cb) {
        const h = json2md.helpers;
        test.expect(h.h1("Title")).toEqual({ h1: "Title" });
        test.expect(h.hr()).toEqual({ hr: "" });
        test.expect(h.code("js", "sum(1, 2)")).toEqual({ code: { language: "js", content: "sum(1, 2)" } });
        test.expect(h.link("title", "source")).toEqual({ link: { title: "title", source: "source" } });
        test.expect(h.img("source", "title")).toEqual({ img: { source: "source", title: "title", alt: "" } });
        test.expect(h.table(["a"], [["1"]], { pretty: true })).toEqual({ table: { pretty: true, headers: ["a"], rows: [["1"]] } });
        test.expect(json2md([
            h.h1("JSON To Markdown"),
            h.p(h.text(["Hello ", h.bold("World")])),
            h.code("js", "sum(1, 2)")
        ])).toBe("# JSON To Markdown\n\nHello **World**\n\n```js\nsum(1, 2)\n```\n");
        cb();
    })
});

tester.describe("json2md.async", test => {
    test.it("should return a Promise instance", function(cb) {
        const p = json2md.async({
            h1: "Heading 1"
        }).then(function (result) {
            test.expect(result).toBe("# Heading 1\n");
            cb();
        }).catch(function (err) {
            cb(err)
        });
        test.expect(p instanceof Promise).toBe(true);
    });

    test.it("should accept an array", function(cb) {
        const p = json2md.async([
            { h1: "Heading 1" },
            { h2: "Heading 2" },
        ]).then(function (result) {
            test.expect(result).toBe("# Heading 1\n\n## Heading 2\n");
            cb();
        }).catch(function (err) {
            cb(err)
        });
        test.expect(p instanceof Promise).toBe(true);
    });

    test.it("should have same behaviors to original json2md", function(cb) {
        Promise.all([
            json2md.async({
                h1: "Heading 1"
            }).then((result) => {
                test.expect(result).toBe("# Heading 1\n");
            }),

            json2md.async({
                h2: "Heading 2"
            }).then((result) => {
                test.expect(result).toBe("## Heading 2\n");
            }),

            json2md.async({
                h3: "Heading 3"
            }).then((result) => {
                test.expect(result).toBe("### Heading 3\n");
            }),

            json2md.async({
                blockquote: "Some content"
            }).then((result) => {
                test.expect(result).toBe("> Some content\n");
            }),
        ]).then(function () {
            cb();
        }).catch(function (err) {
            cb(err)
        });
    });

    test.it("should support custom types which have same behaviors to original json2md", function(cb) {
        json2md.converters.sayHello = function(input, json2md) {
            return "Hello " + input + "!";
        };

        json2md.async({
            sayHello: "World"
        }).then((result) => {
            test.expect(result).toBe("Hello World!\n");
            cb();
        }).catch(function (err) {
            cb(err)
        });
    });

    test.it("should support async converter", function(cb) {
        json2md.converters.asyncConvert = function(input, json2md) {
            return new Promise(function(resolve) {
                setTimeout(function() {
                    resolve("Hello " + input + "!");
                }, 100);
            });
        };

        json2md.async({
            asyncConvert: "World"
        }).then((result) => {
            test.expect(result).toBe("Hello World!\n");
            cb();
        }).catch(function (err) {
            cb(err)
        });
    });

    test.it("should keep order when async converters finished at different times", function(cb) {
        json2md.converters.asyncConvert2 = function(input, json2md) {
            return new Promise(function(resolve) {
                setTimeout(function() {
                    resolve("Hello " + input.text + "!");
                }, input.timeout);
            });
        };

        Promise.all([
            json2md.async([
                { h1: "Heading 1" },
                { asyncConvert2: {text: "World", timeout: 200} },
                { h2: "Heading 2" },
                { asyncConvert2: {text: "hello", timeout: 100} },
            ]).then((result) => {
                test.expect(result).toBe("# Heading 1\n\nHello World!\n\n## Heading 2\n\nHello hello!\n");
            }),
        ]).then(function () {
            cb();
        }).catch(function (err) {
            cb(err)
        });
    });
});
