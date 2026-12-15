import { zodResolver } from "@hookform/resolvers/zod";
import { type UseFieldArrayAppend, useForm, useWatch } from "react-hook-form";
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

  const transportationtypeValue = useWatch({
    control,
    name: "transportationType",
  });

  const handleSubmitForm = (transfer: TransferFormData) => {
    console.log(transfer);
    appendActivityAndTransfer({
      type: "transfer",
      start: transfer.start,
      end: transfer.end,
      unit: transfer.unit,
      duration: transfer.duration,
      transportationType: transfer.transportationType,
      vehicleSize: transfer.vehicleSize,
      fuelType: transfer.fuelType,
    });

    onSuccess?.();
  };

  return {
    transportationtypeValue,
    control,
    reset,
    onSubmit: handleSubmit(handleSubmitForm),
  };
}
