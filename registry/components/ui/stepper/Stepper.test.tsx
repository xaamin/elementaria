import { expect, jest, test } from '@jest/globals';
import {
  render,
  screen,
  userEvent,
  within,
} from '@testing-library/react-native';
import { useState } from 'react';

import type { Step, StepperOrientation } from '@/components/ui/stepper';
import { Text } from '@/components/ui/text';
import { deferred } from '@/testing/deferred';

import { Stepper } from './Stepper';

const steps: Step[] = [
  { id: 'account', title: 'Account' },
  { id: 'profile', title: 'Profile' },
  { id: 'review', title: 'Review' },
];

/** Keeps the step it was mounted for, exposing content reused across steps. */
function StepContent({ index }: { index: number }) {
  const [mountedFor] = useState(index);

  return <Text>{`Content ${mountedFor}`}</Text>;
}

const contentSteps = steps.map((step, index) => ({
  ...step,
  content: <StepContent index={index} />,
}));

function header(index: number) {
  return screen.getByRole('button', {
    name: `Step ${index + 1}: ${steps[index].title}`,
  });
}

function ControlledStepper({
  orientation,
  onStepChange,
}: {
  orientation: StepperOrientation;
  onStepChange: (index: number) => void;
}) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <Stepper
      steps={contentSteps}
      orientation={orientation}
      showControls={false}
      activeStep={activeStep}
      onStepChange={(index) => {
        onStepChange(index);
        setActiveStep(index);
      }}
    />
  );
}

for (const orientation of ['horizontal', 'vertical'] as const) {
  test(`${orientation} headers enable only completed and pending steps that can be selected`, async () => {
    const { rerender } = await render(
      <Stepper
        steps={steps.map((step, index) => ({ ...step, disabled: index === 2 }))}
        activeStep={1}
        orientation={orientation}
        showControls={false}
      />,
    );

    expect(header(0)).toBeEnabled();
    expect(header(1)).toBeDisabled();
    expect(header(1)).toBeSelected();
    expect(header(2)).toBeDisabled();

    await rerender(
      <Stepper
        steps={steps}
        activeStep={1}
        orientation={orientation}
        showControls={false}
        allowStepSelect={false}
      />,
    );

    expect(header(0)).toBeDisabled();
    expect(header(2)).toBeDisabled();
  });

  for (const controlled of [false, true]) {
    // Each layout remounts the step content when the active step changes, so
    // state from the previous step does not leak into the next one.
    test(`${orientation} opens the selected step content (${controlled ? 'controlled' : 'uncontrolled'})`, async () => {
      const onStepChange = jest.fn();

      if (controlled) {
        await render(
          <ControlledStepper
            orientation={orientation}
            onStepChange={onStepChange}
          />,
        );
      } else {
        await render(
          <Stepper
            steps={contentSteps}
            orientation={orientation}
            showControls={false}
            defaultActiveStep={0}
            onStepChange={onStepChange}
          />,
        );
      }

      expect(screen.getByText('Content 0')).toBeOnTheScreen();

      for (const index of [2, 0, 1]) {
        expect(header(index)).toBeEnabled();

        await userEvent.press(header(index));

        expect(onStepChange).toHaveBeenLastCalledWith(index);
        expect(screen.getAllByText(/^Content \d$/)).toHaveLength(1);
        expect(screen.getByText(`Content ${index}`)).toBeOnTheScreen();
        expect(header(index)).toBeSelected();
      }
    });
  }

  test(`${orientation} ignores header presses while validation is pending`, async () => {
    const validation = deferred<boolean>();

    await render(
      <Stepper
        steps={contentSteps}
        defaultActiveStep={1}
        orientation={orientation}
        onBeforeNext={() => validation.promise}
      />,
    );

    expect(screen.getByText('Content 1')).toBeOnTheScreen();

    await userEvent.press(screen.getByText('Next'));

    expect(header(0)).toBeDisabled();

    await userEvent.press(header(0));

    expect(screen.queryByText('Content 0')).not.toBeOnTheScreen();

    validation.resolve(true);

    expect(await screen.findByText('Complete')).toBeOnTheScreen();
    expect(header(2)).toBeSelected();
    expect(header(0)).toBeEnabled();
  });

  test(`${orientation} Next validates, skips disabled steps and completes on the last step`, async () => {
    const onBeforeNext = jest.fn<(step: number) => boolean>(() => false);
    const onComplete = jest.fn<() => void>();

    await render(
      <Stepper
        steps={steps.map((step, index) => ({ ...step, disabled: index === 1 }))}
        orientation={orientation}
        onBeforeNext={onBeforeNext}
        onComplete={onComplete}
      />,
    );

    await userEvent.press(screen.getByText('Next'));

    expect(onBeforeNext).toHaveBeenCalledWith(0);
    expect(header(0)).toBeSelected();

    onBeforeNext.mockReturnValue(true);

    await userEvent.press(screen.getByText('Next'));

    expect(header(2)).toBeSelected();
    expect(onComplete).not.toHaveBeenCalled();

    await userEvent.press(screen.getByText('Complete'));

    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(header(2)).toBeSelected();

    await userEvent.press(screen.getByText('Previous'));

    expect(header(0)).toBeSelected();
  });

  test(`${orientation} shares step selection and description visibility`, async () => {
    const onStepChange = jest.fn();
    const describedSteps = steps.map((step) => ({
      ...step,
      description: `Description for ${step.id}`,
    }));

    const { rerender } = await render(
      <Stepper
        steps={describedSteps}
        defaultActiveStep={2}
        orientation={orientation}
        showControls={false}
        onStepChange={onStepChange}
      />,
    );

    expect(screen.getByText('Description for account')).toBeOnTheScreen();
    expect(header(0)).toBeEnabled();

    await userEvent.press(header(0));

    expect(onStepChange).toHaveBeenCalledWith(0);
    expect(header(0)).toBeSelected();

    await rerender(
      <Stepper
        steps={describedSteps}
        activeStep={2}
        orientation={orientation}
        showControls={false}
        allowStepSelect={false}
        hideDescriptions
      />,
    );

    for (const index of [0, 1, 2]) {
      expect(header(index)).toBeDisabled();
    }

    expect(screen.queryByText(/^Description for /)).not.toBeOnTheScreen();
  });

  test(`${orientation} marks completed steps and numbers the active and pending ones`, async () => {
    const { rerender } = await render(
      <Stepper
        steps={steps}
        activeStep={1}
        orientation={orientation}
        showControls={false}
      />,
    );

    expect(within(header(0)).getByText('✓')).toBeOnTheScreen();
    expect(within(header(1)).getByText('2')).toBeOnTheScreen();
    expect(within(header(2)).getByText('3')).toBeOnTheScreen();

    await rerender(
      <Stepper
        steps={steps}
        activeStep={2}
        orientation={orientation}
        showControls={false}
      />,
    );

    expect(within(header(1)).getByText('✓')).toBeOnTheScreen();
    expect(within(header(2)).getByText('3')).toBeOnTheScreen();

    await rerender(
      <Stepper
        steps={steps}
        activeStep={0}
        orientation={orientation}
        showControls={false}
      />,
    );

    expect(screen.queryByText('✓')).not.toBeOnTheScreen();
    expect(within(header(0)).getByText('1')).toBeOnTheScreen();
  });
}

test('the navigation controls are buttons named by their labels on every step', async () => {
  const onComplete = jest.fn<() => void>();

  await render(
    <Stepper
      steps={steps}
      nextLabel="Next"
      previousLabel="Previous"
      completeLabel="Completar"
      onComplete={onComplete}
    />,
  );

  expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled();

  await userEvent.press(screen.getByRole('button', { name: 'Next' }));

  expect(screen.getByRole('button', { name: 'Previous' })).toBeEnabled();

  await userEvent.press(screen.getByRole('button', { name: 'Next' }));

  expect(screen.queryByRole('button', { name: 'Next' })).not.toBeOnTheScreen();

  await userEvent.press(screen.getByRole('button', { name: 'Completar' }));

  expect(onComplete).toHaveBeenCalledTimes(1);
});
