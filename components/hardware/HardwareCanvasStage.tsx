"use client";

import type { SimulatorSnapshot } from "@/lib/simulator/types";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Circle,
  Group,
  Text as KonvaText,
  Layer,
  Rect,
  Stage,
} from "react-konva";

export type HardwareCanvasProps = {
  snapshot: SimulatorSnapshot;
  buttonPressed: boolean;
  sensorValues: Record<string, number>;
  onButtonToggle: () => void;
  showButton?: boolean;
  buttonLabel?: string;
};

function glowOpacity(brightness: number) {
  return Math.max(0.12, Math.min(brightness / 255, 1));
}

const BASE_STAGE_WIDTH = 900;
const BASE_STAGE_HEIGHT = 320;

export function HardwareCanvasStage({
  snapshot,
  buttonPressed,
  sensorValues,
  onButtonToggle,
  showButton = true,
  buttonLabel = "Push Button",
}: HardwareCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState(BASE_STAGE_WIDTH);
  const leds = useMemo(
    () => Object.values(snapshot.leds).sort((a, b) => a.pin - b.pin),
    [snapshot.leds],
  );
  const scale = stageWidth / BASE_STAGE_WIDTH;
  const stageHeight = Math.round(BASE_STAGE_HEIGHT * scale);
  const boardX = 12;
  const boardY = 12;
  const boardWidth = 876;
  const boardHeight = 296;
  const boardInnerX = 28;
  const boardInnerY = 24;
  const hasSensors = Object.keys(sensorValues).length > 0;
  const showControlPanel = showButton || hasSensors;
  const controlPanelWidth = showControlPanel ? 210 : 0;
  const contentGap = 18;
  const ledAreaX = boardInnerX;
  const ledAreaY = 58;
  const ledAreaWidth =
    boardWidth -
    (boardInnerX - boardX) * 2 -
    controlPanelWidth -
    (showControlPanel ? contentGap : 0);
  const ledAreaHeight = boardHeight - 86;
  const controlPanelX = ledAreaX + ledAreaWidth + contentGap;
  const controlPanelY = 58;

  const ledColumns = Math.max(
    1,
    Math.min(3, Math.ceil(Math.sqrt(Math.max(1, leds.length)))),
  );
  const ledRows = Math.max(1, Math.ceil(Math.max(1, leds.length) / ledColumns));
  const ledCellWidth = ledAreaWidth / ledColumns;
  const ledCellHeight = Math.min(120, ledAreaHeight / ledRows);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const updateSize = () => {
      const nextWidth = Math.min(
        BASE_STAGE_WIDTH,
        Math.floor(element.clientWidth),
      );
      setStageWidth(Math.max(260, nextWidth));
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="overflow-hidden rounded-xl border border-text/10 bg-bg p-2">
      <div ref={containerRef} className="w-full">
        <Stage
          width={stageWidth}
          height={stageHeight}
          scaleX={scale}
          scaleY={scale}
        >
          <Layer>
            <Rect
              x={12}
              y={12}
              width={876}
              height={296}
              cornerRadius={14}
              fill="#F8FAFC"
              stroke="#0F172A"
              strokeWidth={1}
            />

            <KonvaText
              x={28}
              y={24}
              text="Hardware Visualization (ESP32 learning board)"
              fontSize={18}
              fill="#0F172A"
              fontStyle="bold"
            />

            {showControlPanel ? (
              <Rect
                x={controlPanelX}
                y={controlPanelY}
                width={controlPanelWidth}
                height={boardHeight - 76}
                cornerRadius={12}
                stroke="#0F172A"
                strokeWidth={1}
                opacity={0.15}
              />
            ) : null}

            {leds.map((led, index) => {
              const column = index % ledColumns;
              const row = Math.floor(index / ledColumns);
              const cellX = ledAreaX + column * ledCellWidth;
              const cellY = ledAreaY + row * ledCellHeight;
              const x = cellX + ledCellWidth / 2 - 20;
              const y = cellY + 38;
              const fillAlpha = glowOpacity(led.brightness);

              return (
                <Group key={led.pin}>
                  <KonvaText
                    x={cellX + 6}
                    y={cellY}
                    width={Math.max(90, ledCellWidth - 12)}
                    align="center"
                    text={`${led.label} (GPIO ${led.pin})`}
                    fontSize={12}
                    fill="#0F172A"
                  />
                  <Circle
                    x={x + 20}
                    y={y + 20}
                    radius={34}
                    fill={led.color}
                    opacity={fillAlpha}
                    shadowColor={led.color}
                    shadowBlur={led.isOn ? 30 : 8}
                    shadowOpacity={fillAlpha}
                    stroke="#0F172A"
                    strokeWidth={1}
                  />
                  <Circle
                    x={x + 20}
                    y={y + 20}
                    radius={42}
                    stroke={led.isOn ? led.color : "#0F172A"}
                    strokeWidth={2}
                    opacity={0.9}
                  />
                  <KonvaText
                    x={cellX + 8}
                    y={cellY + 108}
                    width={Math.max(90, ledCellWidth - 16)}
                    align="center"
                    text={`State: ${led.isOn ? "ON" : "OFF"}`}
                    fontSize={11}
                    fill={led.isOn ? "#16A34A" : "#0F172A"}
                  />
                  <KonvaText
                    x={cellX + 8}
                    y={cellY + 126}
                    width={Math.max(90, ledCellWidth - 16)}
                    align="center"
                    text={`PWM Brightness: ${led.brightness}/255`}
                    fontSize={11}
                    fill="#0F172A"
                  />
                </Group>
              );
            })}

            {showButton ? (
              <>
                <KonvaText
                  x={controlPanelX + 16}
                  y={controlPanelY + 14}
                  text={buttonLabel}
                  fontSize={13}
                  fill="#0F172A"
                />
                <Rect
                  x={controlPanelX + 16}
                  y={controlPanelY + 38}
                  width={controlPanelWidth - 32}
                  height={40}
                  cornerRadius={10}
                  fill={buttonPressed ? "#DC2626" : "#2563EB"}
                  stroke="#0F172A"
                  strokeWidth={2}
                  onClick={onButtonToggle}
                  onTap={onButtonToggle}
                />
                <KonvaText
                  x={controlPanelX + 16}
                  y={controlPanelY + 50}
                  width={controlPanelWidth - 32}
                  align="center"
                  text={buttonPressed ? "PRESSED" : "RELEASED"}
                  fontSize={12}
                  fill="#F8FAFC"
                />
              </>
            ) : null}

            {hasSensors ? (
              <>
                <KonvaText
                  x={controlPanelX + 16}
                  y={controlPanelY + (showButton ? 94 : 14)}
                  text="Sensors"
                  fontSize={13}
                  fill="#0F172A"
                />
                <Rect
                  x={controlPanelX + 16}
                  y={controlPanelY + (showButton ? 118 : 38)}
                  width={controlPanelWidth - 32}
                  height={52}
                  cornerRadius={10}
                  stroke="#0F172A"
                  strokeWidth={1}
                  opacity={0.12}
                />
                <KonvaText
                  x={controlPanelX + 24}
                  y={controlPanelY + (showButton ? 128 : 48)}
                  width={controlPanelWidth - 48}
                  text={Object.entries(sensorValues)
                    .map(([id, value]) => `${id}: ${Math.round(value)}`)
                    .join("\n")}
                  fontSize={12}
                  lineHeight={1.3}
                  fill="#0F172A"
                />
              </>
            ) : null}
          </Layer>
        </Stage>
      </div>
    </div>
  );
}
