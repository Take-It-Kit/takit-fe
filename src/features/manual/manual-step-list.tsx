import { Fragment } from "react";

import { View } from "react-native";

import type { ManualStep } from "@/types/manual";

import ManualStepCard from "./manual-step-card";

type ManualStepListProps = {
  steps: ManualStep[];
};

export default function ManualStepList({ steps }: ManualStepListProps) {
  return (
    <View className="pt-2">
      {steps.map((step, index) => (
        <Fragment key={step.id}>
          {index > 0 && <View className="h-px bg-[#DFDFDF]" />}
          <ManualStepCard order={index + 1} content={step.content} images={step.images} />
        </Fragment>
      ))}
    </View>
  );
}
