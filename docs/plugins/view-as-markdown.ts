import path from 'node:path'

type ViewAsMarkdownParams = {
  baseUrl: string
}

type MarkdownRoot = {
  children: { type: string; name?: string; children?: unknown[] }[]
}

type MarkdownFile = {
  path: string
}

export const viewAsMarkdown = ({ baseUrl }: ViewAsMarkdownParams) => {
  return (root: MarkdownRoot, file: MarkdownFile) => {
    const titleIndex = root.children.findIndex(({ name }) => {
      return name === 'header'
    })
    const link = {
      type: 'link',
      url: `pathname://${baseUrl}docs/${path.basename(file.path)}`,
      children: [{ type: 'text', value: 'View as Markdown' }]
    }

    root.children.splice(titleIndex + 1, 0, {
      type: 'paragraph',
      children: [link]
    })
  }
}
