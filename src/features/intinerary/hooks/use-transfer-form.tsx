import { zodResolver } from "@hookform/resolvers/zod";
import { type UseFieldArrayAppend, useForm } from "react-hook-form";
import type { ItineraryFormData } from "../schemas/itinerary.schema";
import {
  type TransferFormData,
  transferSchema,
} from "../schemas/transfer.schema";

interface UseTransferFormProps {
  appendActivityAndTransfer: UseFieldArrayAppend<
    ItineraryFormData,
    `plans.${number}.activitiesAndTransfers`
  >;
  onSuccess?: () => void;
}

export default function useTransferForm({
  appendActivityAndTransfer,
  onSuccess,
}: UseTransferFormProps) {
  const { control, handleSubmit, reset } = useForm<TransferFormData>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      start: undefined,
      end: undefined,
      transportationType: undefined,
      duration: 1,
      unit: undefined,
    },
  });

  const handleSubmitForm = (transfer: TransferFormData) => {
    appendActivityAndTransfer({
      type: "transfer",
      start: transfer.start,
      end: transfer.end,
      unit: transfer.unit,
      duration: transfer.duration,
      transportationType: transfer.transportationType,
    });

    onSuccess?.();
  };

  return {
    control,
    reset,
    onSubmit: handleSubmit(handleSubmitForm),
  };
}
