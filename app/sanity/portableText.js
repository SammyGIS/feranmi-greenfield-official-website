export const components = {
  types: {},
  block: {
    h1: ({ children }) => <h1 className="my-4 text-3xl font-bold">{children}</h1>,
    h2: ({ children }) => <h2 className="my-4 text-3xl font-bold md:text-4xl">{children}</h2>,
    h3: ({ children }) => <h3 className="my-4 text-2xl font-bold md:text-3xl">{children}</h3>,
    normal: ({ children }) => <p className="my-2 text-justify text-lg">{children}</p>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
  },
  list: {
    bullet: ({ children }) => <ul className="ml-10 list-disc">{children}</ul>,
    number: ({ children }) => <ol className="ml-10 list-decimal">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
    number: ({ children }) => <li>{children}</li>,
  },
}
