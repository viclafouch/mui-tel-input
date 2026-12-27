import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { MuiTelInput } from './index'

describe('components/MuiTelInput on the server', () => {
  it('should render its value without a browser', () => {
    const html = renderToString(
      <MuiTelInput
        name="phone"
        defaultValue="+33 639982631"
        defaultCountry="FR"
        forceCallingCode
        withExtension
      />
    )

    expect(html).toContain('value="6 39 98 26 31"')
    expect(html).toContain('name="phone" value="+33 6 39 98 26 31"')
  })
})
