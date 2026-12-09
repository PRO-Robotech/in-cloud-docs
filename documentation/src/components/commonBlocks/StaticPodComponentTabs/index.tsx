import React from 'react'
import Details from '@theme/Details'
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
          <Details
            open
            className="custom-gray-block"
            summary={
              <summary>
                <span className="static-pod-summary">
                  <span>{locale === 'ru' ? `Настройка ${name}` : `${name} setup`}</span>
                  <span className="obligatory-note-orange">{locale === 'ru' ? '● Обязателен к применению' : '● Required'}</span>
                </span>
              </summary>
            }
          >
            {manifest}
          </Details>
        </TabItem>
      ))}
    </Tabs>
  )
}
