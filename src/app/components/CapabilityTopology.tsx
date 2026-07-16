'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { capabilityMap } from '@/data/data';

const iconByGroup: Record<string, string> = {
  Backend: 'ServerStackIcon',
  Realtime: 'BoltIcon',
  Cloud: 'CloudIcon',
  'AI / Vision': 'CpuChipIcon',
  Data: 'CircleStackIcon',
  Frontend: 'RectangleGroupIcon',
  Security: 'ShieldCheckIcon',
  'Domain Systems': 'Squares2X2Icon',
};

export default function CapabilityTopology() {
  const layers = [
    {
      label: 'Interface Layer',
      caption: 'Dashboards, tools, immersive product surfaces',
      groups: ['Frontend', 'Domain Systems'],
    },
    {
      label: 'Application Layer',
      caption: 'APIs, realtime workflows, intelligent automation',
      groups: ['Backend', 'Realtime', 'AI / Vision'],
    },
    {
      label: 'Platform Layer',
      caption: 'Cloud, data paths, access boundaries',
      groups: ['Cloud', 'Data', 'Security'],
    },
  ];

  return (
    <div className="capability-stack" aria-label="Capability map">
      <div className="capability-stack-legend">
        <span>Product</span>
        <span>Services</span>
        <span>Platform</span>
      </div>

      <div className="capability-stack-rail" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      {layers.map((layer, layerIndex) => (
        <section
          className="capability-stack-layer"
          key={layer.label}
          style={{ animationDelay: `${layerIndex * 90}ms` }}
        >
          <div className="capability-stack-layer-copy">
            <span className="capability-stack-layer-label">{layer.label}</span>
            <p>{layer.caption}</p>
          </div>

          <div className="capability-stack-nodes">
            {layer.groups.map((group) => {
              const capability = capabilityMap.find((item) => item.group === group);
              if (!capability) return null;

              return (
                <button
                  type="button"
                  className="capability-stack-node"
                  key={capability.group}
                  title={`${capability.group}: ${capability.summary}`}
                >
                  <Icon name={iconByGroup[capability.group] || 'Squares2X2Icon'} size={14} />
                  <span>{capability.group}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}

      <div className="capability-stack-outcome">
        <span className="capability-node-dot" />
        <span>Scalable systems across backend, cloud, realtime, AI, and interface work</span>
      </div>
    </div>
  );
}
