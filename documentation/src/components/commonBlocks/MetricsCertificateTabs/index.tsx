import React from 'react'
import TabItem from '@theme/TabItem'

export function metricsCertificateTabs(controllerManager: React.ReactNode, scheduler: React.ReactNode) {
  const certificates = [
    { name: 'controller-manager-server', label: 'Controller server', content: controllerManager },
    { name: 'scheduler-server', label: 'Scheduler server', content: scheduler },
  ]

  return certificates.map(({ name, label, content }) => (
    <TabItem key={name} value={name} label={label}>
      <details open className="custom-gray-block">
        <summary>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <p style={{ marginBottom: 0 }}>{label}</p>
          </div>
        </summary>
        {content}
      </details>
    </TabItem>
  ))
}
