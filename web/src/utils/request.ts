import { API_BASE_URL } from '@/config'

interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: Record<string, unknown>
  /** 失败时是否静默（默认弹 toast） */
  silent?: boolean
}

interface ApiResult<T> {
  code: number
  message: string
  data: T
}

/** 带登录态的请求（暂不接鉴权，token 预留） */
export function request<T>(options: RequestOptions): Promise<T> {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${API_BASE_URL}${options.url}`,
      method: options.method ?? 'GET',
      data: options.data,
      header: { 'Content-Type': 'application/json' },
      success: (res) => {
        const body = res.data as ApiResult<T>
        if (res.statusCode >= 200 && res.statusCode < 300 && body?.code === 0) {
          resolve(body.data)
          return
        }
        const message = body?.message || `请求失败（${res.statusCode}）`
        if (!options.silent) uni.showToast({ title: message, icon: 'none' })
        reject(new Error(message))
      },
      fail: (err) => {
        const message = err?.errMsg || '网络请求失败'
        console.error(`[API 失败] ${options.url}`, err)
        if (!options.silent) uni.showToast({ title: message, icon: 'none' })
        reject(new Error(message))
      },
    })
  })
}

/** 带 mock 降级的请求：接口失败时回退本地数据，保证 UI 不空白 */
export async function requestWithFallback<T>(
  options: RequestOptions & { fallback: T },
): Promise<T> {
  try {
    return await request<T>({ ...options, silent: true })
  } catch (err) {
    // 降级时打印，避免接口失败被静默吞掉
    console.warn(`[API 降级] ${options.url}`, err)
    return options.fallback
  }
}
