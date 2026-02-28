"use client";

import { create } from "zustand";
import { defaultLanguage, type SupportedLanguage } from "@/lib/content/languages";
import { getSimulatorBackend } from "@/lib/simulator/backend";
import type { SimulatorBackend } from "@/lib/simulator/backend/types";
import type { ProgramExample, SimulatorInputs, SimulatorSnapshot } from "@/lib/simulator/types";

type SimulatorStore = {
  language: SupportedLanguage;
  backend: SimulatorBackend;
  availableExamples: ProgramExample[];
  selectedExampleId: string;
  activeProgram: ProgramExample;
  playhead: number;
  isPlaying: boolean;
  editorCode: string;
  parseErrors: string[];
  inputs: SimulatorInputs;
  snapshot: SimulatorSnapshot;
  selectExample: (exampleId: string) => void;
  setPlayhead: (playhead: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
  togglePlaying: () => void;
  stopPlaying: () => void;
  setEditorCode: (code: string) => void;
  setButtonPressed: (pressed: boolean) => void;
  setSensorValue: (sensorId: string, value: number) => void;
  configureLanguage: (language: SupportedLanguage, initialExampleId?: string) => void;
};

function getExample(backend: SimulatorBackend, exampleId: string): ProgramExample {
  return backend.examplesById[exampleId] ?? backend.examplesById[backend.defaultExampleId];
}

function createInputs(example: ProgramExample): SimulatorInputs {
  return {
    buttonPressed: false,
    sensors: Object.fromEntries(
      (example.hardware.sensors ?? []).map((sensor) => [sensor.id, sensor.initial])
    )
  };
}

function createSession(backend: SimulatorBackend, exampleId?: string) {
  const targetExampleId = exampleId ?? backend.defaultExampleId;
  const example = getExample(backend, targetExampleId);
  const inputs = createInputs(example);

  return {
    backend,
    availableExamples: backend.simulatorExamples,
    selectedExampleId: example.id,
    activeProgram: example,
    playhead: 0,
    isPlaying: false,
    editorCode: example.code,
    parseErrors: [],
    inputs,
    snapshot: backend.simulateToStep(example, 0, inputs)
  };
}

const initialBackend = getSimulatorBackend(defaultLanguage);

export const useSimulatorStore = create<SimulatorStore>((set, get) => ({
  language: defaultLanguage,
  ...createSession(initialBackend, initialBackend.defaultExampleId),

  selectExample: (exampleId) => {
    const state = get();
    set(createSession(state.backend, exampleId));
  },

  setPlayhead: (playhead) => {
    const state = get();
    const example = state.activeProgram;
    const bounded = Math.max(0, Math.min(playhead, example.instructions.length));
    const snapshot = state.backend.simulateToStep(example, bounded, state.inputs);
    set({
      playhead: bounded,
      snapshot,
      isPlaying: state.isPlaying
    });
  },

  nextStep: () => {
    const state = get();
    const example = state.activeProgram;
    const nextPlayhead = Math.min(state.playhead + 1, example.instructions.length);
    const snapshot = state.backend.simulateToStep(example, nextPlayhead, state.inputs);
    set({
      playhead: nextPlayhead,
      snapshot,
      isPlaying: state.isPlaying
    });
  },

  prevStep: () => {
    const state = get();
    const example = state.activeProgram;
    const nextPlayhead = Math.max(state.playhead - 1, 0);
    const snapshot = state.backend.simulateToStep(example, nextPlayhead, state.inputs);
    set({
      playhead: nextPlayhead,
      snapshot,
      isPlaying: false
    });
  },

  reset: () => {
    const state = get();
    const example = state.activeProgram;
    set({
      playhead: 0,
      isPlaying: false,
      snapshot: state.backend.simulateToStep(example, 0, state.inputs)
    });
  },

  togglePlaying: () => {
    set((state) => ({ isPlaying: !state.isPlaying }));
  },

  stopPlaying: () => {
    set({ isPlaying: false });
  },

  setEditorCode: (code) => {
    const state = get();
    const baseExample = getExample(state.backend, state.selectedExampleId);
    const parseResult = state.backend.tryParseProgramFromEditor(baseExample, code);

    if (!parseResult) {
      set({ editorCode: code, parseErrors: [] });
      return;
    }

    if (!parseResult.ok) {
      set({
        editorCode: code,
        parseErrors: parseResult.errors.map((err) => `Line ${err.line}: ${err.message}`)
      });
      return;
    }

    const nextProgram = parseResult.program;
    const boundedPlayhead = Math.max(0, Math.min(state.playhead, nextProgram.instructions.length));
    const snapshot = state.backend.simulateToStep(nextProgram, boundedPlayhead, state.inputs);

    set({
      editorCode: code,
      activeProgram: nextProgram,
      playhead: boundedPlayhead,
      parseErrors: [],
      snapshot
    });
  },

  setButtonPressed: (pressed) => {
    const state = get();
    const example = state.activeProgram;
    const inputs = { ...state.inputs, buttonPressed: pressed };
    set({
      inputs,
      snapshot: state.backend.simulateToStep(example, state.playhead, inputs)
    });
  },

  setSensorValue: (sensorId, value) => {
    const state = get();
    const example = state.activeProgram;
    const inputs = {
      ...state.inputs,
      sensors: {
        ...state.inputs.sensors,
        [sensorId]: value
      }
    };

    set({
      inputs,
      snapshot: state.backend.simulateToStep(example, state.playhead, inputs)
    });
  },

  configureLanguage: (language, initialExampleId) => {
    const backend = getSimulatorBackend(language);
    set({
      language,
      ...createSession(backend, initialExampleId)
    });
  }
}));
