export type AnalyticsEvent =
  | 'store_click'
  | 'cta_click'
  | 'demo_use'
  | 'pricing_interaction'
  | 'enterprise_enquiry'

// Tracking stays inert until a privacy reviewed analytics provider is approved.
export function track(event: AnalyticsEvent) {
  void event
}
