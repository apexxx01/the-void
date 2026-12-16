import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { HelplineList } from "@/components/HelplineList";

interface SOSModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SOSModal({ open, onOpenChange }: SOSModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-black border-white/20 text-white rounded-none sm:max-w-md font-mono" data-testid="modal-sos">
        <DialogHeader>
          <DialogTitle className="text-xl glitch" data-text="YOU ARE NOT ALONE">YOU ARE NOT ALONE</DialogTitle>
          <DialogDescription className="text-white/70 pt-4 text-base">
            Please reach out. Someone wants to listen.
          </DialogDescription>
        </DialogHeader>
        <div className="py-6">
          <HelplineList />
        </div>
      </DialogContent>
    </Dialog>
  );
}
