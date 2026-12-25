import { copyFile, glob, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import docusaurusPluginLlms from 'docusaurus-plugin-llms'
import type { LoadContext, Plugin } from '@docusaurus/types'

const getHtmlFile = (markdownFile: string) => {
  const { dir, name } = path.parse(markdownFile)

  return name === 'index'
    ? path.join(dir, 'index.html')
    : path.join(dir, name, 'index.html')
}

export const llms = (context: LoadContext): Plugin => {
  const { baseUrl, siteConfig } = context
  const siteUrl = new URL(baseUrl, siteConfig.url).href
  const llmsUrl = `${siteUrl}llms.txt`
  const plugin = docusaurusPluginLlms(context, {
    generateMarkdownFiles: true,
    includeOrder: ['getting-started.md'],
    rootContent: `All the pages in one file: [index.md](${siteUrl}index.md), also served as llms-full.txt. A live demo runs on ${siteUrl}`
  })

  return {
    name: 'llms',
    injectHtmlTags() {
      return {
        headTags: [
          { tagName: 'link', attributes: { rel: 'describedby', href: llmsUrl } }
        ],
        preBodyTags: [
          {
            tagName: 'div',
            attributes: { class: 'for-ai-agents', 'data-nosnippet': true },
            innerHTML: `For AI agents: every page of this documentation also exists in Markdown, at its address with .md in place of the last slash. The index of all the pages is <a href="${llmsUrl}" tabindex="-1">llms.txt</a>.`
          }
        ]
      }
    },
    async postBuild(props) {
      await plugin.postBuild?.({ ...props, content: undefined })

      const { outDir } = props
      await copyFile(
        path.join(outDir, 'llms-full.txt'),
        path.join(outDir, 'index.md')
      )

      for await (const file of glob('**/*.md', { cwd: outDir })) {
        const markdownPath = path.join(outDir, file)
        const markdown = await readFile(markdownPath, 'utf8')
        await writeFile(
          markdownPath,
          `> For AI agents: the index of this documentation is at ${llmsUrl}\n\n${markdown}`
        )

        const htmlPath = path.join(outDir, getHtmlFile(file))
        const html = await readFile(htmlPath, 'utf8')
        await writeFile(
          htmlPath,
          html.replace(
            '</head>',
            `<link rel="alternate" type="text/markdown" href="${siteUrl}${file}"></head>`
          )
        )
      }
    }
  }
}
