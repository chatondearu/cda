import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { registerHooks, stripTypeScriptTypes } from 'node:module'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { computed, createSSRApp, h, useAttrs } from 'vue'
import { compileScript, parse } from 'vue/compiler-sfc'
import { renderToString } from 'vue/server-renderer'

// Compile the real SFC, so the test needs neither a bundler nor a Nuxt build.
registerHooks({
  load(url, context, nextLoad) {
    if (!url.endsWith('.vue'))
      return nextLoad(url, context)

    const filename = fileURLToPath(url)
    const { descriptor } = parse(readFileSync(filename, 'utf8'), { filename })
    const { content } = compileScript(descriptor, { id: 'test', inlineTemplate: true })
    return { format: 'module', shortCircuit: true, source: stripTypeScriptTypes(content) }
  },
})

// Nuxt auto-imports used by the component.
Object.assign(globalThis, { computed, useAttrs, useLocalePath: () => path => path })

const { default: UiButton } = await import('../app/components/ui/UiButton.vue')

async function renderedTypeInForm(props) {
  const app = createSSRApp({
    render: () => h('form', [h(UiButton, props, () => 'Send')]),
  })
  app.component('NuxtLink', { render: () => h('a') })
  const html = await renderToString(app)
  const button = html.match(/<button[^>]*>/)?.[0]
  assert.ok(button, `no <button> rendered in: ${html}`)
  return button.match(/\stype="([^"]*)"/)?.[1]
}

test('UiButton with type="submit" renders a submit button inside a form', async () => {
  assert.equal(await renderedTypeInForm({ type: 'submit' }), 'submit')
})

test('UiButton does not submit a form unless asked to', async () => {
  assert.equal(await renderedTypeInForm({}), 'button')
  // A missing type attribute would make the browser submit the form.
  assert.equal(await renderedTypeInForm({ type: undefined }), 'button')
})
