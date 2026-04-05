import { ResponseAction } from '@/lib/types';
import { ArrowRight, CheckCircle2, Clock, Loader2, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ResponsePanelProps {
  responses: ResponseAction[];
}

const actionLabels = {
  accept_evacuees: 'Accept Evacuees',
  send_staff: 'Send Staff',
  provide_shelter: 'Provide Shelter',
  send_supplies: 'Send Supplies',
};

const statusConfig = {
  pending: { icon: Clock, className: 'text-muted-foreground', label: 'PENDING' },
  confirmed: { icon: CheckCircle2, className: 'text-safe', label: 'CONFIRMED' },
  in_progress: { icon: Loader2, className: 'text-info animate-spin', label: 'IN PROGRESS' },
  completed: { icon: CheckCircle2, className: 'text-safe', label: 'DONE' },
};

const ResponsePanel = ({ responses }: ResponsePanelProps) => {
  return (
    <div className="rounded-lg border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <Send className="h-4 w-4 text-info" />
        <h2 className="font-mono font-bold text-sm tracking-wide">RESPONSE COORDINATION</h2>
        <span className="ml-auto text-xs font-mono text-muted-foreground">
          {responses.length} ACTION{responses.length !== 1 ? 'S' : ''}
        </span>
      </div>

      <div className="p-3 space-y-2">
        {responses.map((response, index) => {
          const statusInfo = statusConfig[response.status];
          const StatusIcon = statusInfo.icon;
          return (
            <motion.div
              key={response.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3 rounded-md border border-border bg-secondary/30 p-3"
            >
              <StatusIcon className={cn("h-4 w-4 shrink-0", statusInfo.className)} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-semibold text-card-foreground truncate">
                    {response.respondingHotel}
                  </span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0" />
                  <span className="text-[10px] font-mono text-info shrink-0">
                    {actionLabels[response.action]}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground truncate">{response.details}</p>
              </div>
              <span className={cn(
                "text-[10px] font-mono font-bold px-2 py-0.5 rounded shrink-0",
                response.status === 'confirmed' && "bg-safe/10 text-safe",
                response.status === 'in_progress' && "bg-info/10 text-info",
                response.status === 'pending' && "bg-muted text-muted-foreground",
                response.status === 'completed' && "bg-safe/10 text-safe",
              )}>
                {statusInfo.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ResponsePanel;
