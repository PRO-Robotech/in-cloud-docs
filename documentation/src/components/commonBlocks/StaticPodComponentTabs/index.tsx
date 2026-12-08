import React from 'react'
import TabItem from '@theme/TabItem'
import Tabs from '@theme/Tabs'

type Props = {
  locale: 'ru' | 'en'
  apiServer: React.ReactNode
  controllerManager: React.ReactNode
  scheduler: React.ReactNode
}

export const StaticPodComponentTabs = ({
  locale,
  apiServer,
  controllerManager,
  scheduler,
}: Props): React.ReactElement => {
  const components = [
    { name: 'Kube-API', manifest: apiServer },
    { name: 'Kube Controller Manager', manifest: controllerManager },
    { name: 'Kube Scheduler', manifest: scheduler },
  ]

  return (
    <Tabs groupId="component">
      {components.map(({ name, manifest }) => (
        <TabItem key={name} value={name}>
          <details open className="custom-gray-block">
            <summary>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <p style={{ marginBottom: 0 }}>{locale === 'ru' ? `Настройка ${name}` : `${name} setup`}</p>
                <p className="obligatory-note-orange">{locale === 'ru' ? '● Обязателен к применению' : '● Required'}</p>
              </div>
            </summary>
            {manifest}
          </details>
        </TabItem>
      ))}
    </Tabs>
  )
}
