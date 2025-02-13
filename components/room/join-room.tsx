import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAddToRoom } from "@/hooks/room-hook";
import Link from "next/link";

const formSchema = z.object({
  inviteCode: z.string().min(1, "Invalid code"),
});

type FormValues = z.infer<typeof formSchema>;

export const JoinRoom = () => {
  const addToRoom = useAddToRoom();
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      inviteCode: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      setIsLoading(true);
      await addToRoom.mutateAsync(values.inviteCode);
      setOpen(false);
      form.reset();
    } catch (error) {
      console.error("Error joining room:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const onClose = () => {
    setOpen(false);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105">
          Join Room
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[95vw] max-w-2xl h-[50vh] md:h-[35vh] max-h-[800px] p-0 flex flex-col">
        <div className="px-6 py-4 border-b">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold">
              Join Room
            </DialogTitle>
          </DialogHeader>
        </div>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col h-full"
        >
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {/* Invite Code Section */}
            <div className="space-y-2">
              <Label htmlFor="inviteCode" className="text-base font-medium">
                Room Invite Code
              </Label>
              <Input
                id="inviteCode"
                {...form.register("inviteCode")}
                placeholder="Enter invite code"
                disabled={isLoading}
                className="w-full"
              />
              {form.formState.errors.inviteCode && (
                <p className="text-red-500 text-sm">
                  {form.formState.errors.inviteCode.message}
                </p>
              )}
              <div className="flex items-start space-x-2 pt-4">
                <input
                  type="checkbox"
                  id="terms"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-gray-300 focus:ring-purple-500"
                />
                <Label htmlFor="terms" className="text-sm text-gray-500">
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:text-purple-800 underline"
                  >
                    Terms and Conditions
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:text-purple-800 underline"
                  >
                    Privacy Policy
                  </Link>{" "}
                  of JustDate
                </Label>
              </div>
            </div>
          </div>

          <div className="flex-none px-6 py-4 border-t bg-gray-50">
            <div className="flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                disabled={isLoading}
                className="px-4"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isLoading || !acceptedTerms}
                className="bg-gradient-to-r from-pink-500 to-purple-600 px-4"
              >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                {isLoading ? "Joining..." : "Join Room"}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
