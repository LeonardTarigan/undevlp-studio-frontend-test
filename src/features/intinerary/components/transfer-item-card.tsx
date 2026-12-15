import {
  Airplane01Icon,
  ArrowRight02Icon,
  BoatIcon,
  Car03Icon,
  TrainFrontIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/base/button";
import DeleteConfirmationDialog from "@/components/composed/delete-confirmation-dialog";
import { toLabel } from "@/lib/utils";
import type { TransportationType } from "../constants/transportation-type-options";
import type { VehicleFuel } from "../constants/vehicle-fuel-options";
import type { VehicleSize } from "../constants/vehicle-size-options";

interface TransferItemCardProps {
  transportationType: TransportationType;
  startLocation: string;
  endLocation: string;
  approxDuration: string | null;
  vehicleSize?: VehicleSize;
  fuelType?: VehicleFuel;
  onRemove: () => void;
}

export default function TransferItemCard({
  transportationType,
  startLocation,
  endLocation,
  approxDuration,
  vehicleSize,
  fuelType,
  onRemove,
}: TransferItemCardProps) {
  const getTranportationIcon = () => {
    switch (transportationType) {
      case "car":
        return <HugeiconsIcon icon={Car03Icon} size={48} />;
      case "boat":
        return <HugeiconsIcon icon={BoatIcon} size={48} />;
      case "airplane":
        return <HugeiconsIcon icon={Airplane01Icon} size={48} />;
      case "train":
        return <HugeiconsIcon icon={TrainFrontIcon} size={48} />;
    }
  };

  const getInfo = () => {
    switch (transportationType) {
      case "car":
        return `${toLabel(vehicleSize ?? "-")}  // ${toLabel(fuelType ?? "-")}  // ${approxDuration ? `Approx. ${approxDuration}` : "-"}`;
      default:
        return approxDuration ? `Approx. ${approxDuration}` : "-";
    }
  };

  return (
    <div className="w-full flex justify-between gap-4 bg-olive-50 p-3 rounded-xl border boredr-olive-700">
      <div className="relative size-24 shrink-0 rounded-md flex items-center justify-center bg-muted">
        {getTranportationIcon()}
      </div>

      <div className="grow">
        <h4 className="font-semibold line-clamp-1">
          Transfer by {toLabel(transportationType)}
        </h4>
        <p className="text-sm text-olive-500">{getInfo()}</p>
        <p className="text-sm text-olive-500 line-clamp-2 mt-3 flex items-center gap-1">
          {startLocation} <HugeiconsIcon icon={ArrowRight02Icon} size={20} />{" "}
          {endLocation}
        </p>
      </div>

      <DeleteConfirmationDialog
        title={`Delete Activity?`}
        description="This will remove the selected activity from the itinerary."
        onDelete={onRemove}
        triggerElement={
          <Button size="sm" variant="destructive">
            Delete
          </Button>
        }
      />
    </div>
  );
}
