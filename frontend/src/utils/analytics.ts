type GoatCounter = {
  count?: (data: { path: string }) => void
}

const analyticsWindow = window as Window & {
  goatcounter?: GoatCounter
}

let loading: Promise<void> | undefined

export function loadAnalytics(): Promise<void> {
  if (analyticsWindow.goatcounter?.count) {
    return Promise.resolve()
  }

  if (!loading) {
    loading = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script')

      script.src = 'https://gc.zgo.at/count.js'
      script.async = true

      script.setAttribute('data-goatcounter', 'https://project-worldgen.goatcounter.com/')

      script.setAttribute(
        'data-goatcounter-settings',
        JSON.stringify({
          no_onload: true,
          no_events: true,
        }),
      )

      script.onload = () => resolve()

      script.onerror = () => {
        script.remove()
        loading = undefined
        reject(new Error('Analytics could not be loaded'))
      }

      document.head.appendChild(script)
    })
  }

  return loading
}

export function trackPage(path: string) {
  analyticsWindow.goatcounter?.count?.({ path })
}
