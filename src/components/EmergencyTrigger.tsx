import { useState } from 'react';
import { AlertTriangle, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface EmergencyTriggerProps {
  onTrigger: (type: string) => void;
}

const emergencyTypes = [
  { id: 'fire', label: 'FIRE', icon: '🔥' },
  { id: 'earthquake', label: 'EARTHQUAKE', icon: '🌍' },
  { id: 'flood', label: 'FLOOD', icon: '🌊' },
  { id: 'security', label: 'SECURITY', icon: '🛡️' },
  { id: 'medical', label: 'MEDICAL', icon: '🏥' },
  { id: 'evacuation', label: 'EVACUATION', icon: '🚨' },
];

const EmergencyTrigger = ({ onTrigger }: EmergencyTriggerProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-lg border border-emergency/20 bg-card">
      <button
        onClick={() => setExpanded(!expanded)}
        className={cn(
          "w-full flex items-center gap-3 px-4 py-3 transition-colors",
          expanded ? "border-b border-emergency/20" : ""
        )}
      >
        <div className="rounded-md bg-emergency/10 p-2">
          <AlertTriangle className="h-5 w-5 text-emergency" />
        </div>
        <div className="text-left">
          <p className="text-sm font-mono font-bold text-emergency">TRIGGER EMERGENCY</p>
          <p className="text-[10px] text-muted-foreground">Broadcast alert to all network nodes</p>
        </div>
        <Radio className="h-4 w-4 text-emergency ml-auto" />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-3 grid grid-cols-3 gap-2">
              {emergencyTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => {
                    onTrigger(type.id);
                    setExpanded(false);
                  }}
                  className="flex flex-col items-center gap-1 rounded-md border border-border bg-secondary/50 p-3 hover:border-emergency/40 hover:bg-emergency/5 transition-all"
                >
                  <span className="text-lg">{type.icon}</span>
                  <span className="text-[10px] font-mono font-bold text-card-foreground">{type.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EmergencyTrigger;
