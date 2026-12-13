"use client";
import { useState } from "react";
import axios, { AxiosError } from "axios";
import { toast } from "sonner";
import { X } from "lucide-react";
import { Message } from "@/model/User";
import { ApiResponce } from "@/types/ApiResponce";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

type MessageCardProps = {
  message: Message;
  onMessageDelete: (messageId: string) => void;
};

const MessageCard = ({ message, onMessageDelete }: MessageCardProps) => {
  const [open, setOpen] = useState(false);

  const handleDeleteConfirm = async () => {
    try {
      const response = await axios.delete<ApiResponce>(
        `/api/delete-message/${message._id}`,
      );
      toast.success(response.data.message);
      onMessageDelete(String(message._id));
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponce>;
      toast.error(
        axiosError.response?.data.message ?? "Failed to delete message",
      );
    }
  };

  return (
    <>
      <Card className="bg-white text-black">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <CardTitle className="text-base font-semibold">
              {message.content}
            </CardTitle>
            <Button
              variant="destructive"
              size="icon"
              className="shrink-0"
              onClick={() => setOpen(true)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <CardDescription>
            {new Date(message.createdAt).toLocaleString()}
          </CardDescription>
        </CardHeader>
        <CardContent />
      </Card>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this
              message and remove it from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default MessageCard;
