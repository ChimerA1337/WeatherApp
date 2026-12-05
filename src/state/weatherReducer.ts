import { AppError, LoadStatus, WeatherForecast } from "../models/weather";

export interface WeatherState {
  status: LoadStatus;
  query: string;
  forecast: WeatherForecast | null;
  error: AppError | null;
  requestId: number;
}

export const initialWeatherState: WeatherState = {
  status: "idle",
  query: "",
  forecast: null,
  error: null,
  requestId: 0,
};

export type WeatherAction =
  | { type: "search/start"; query: string; requestId: number }
  | { type: "search/success"; requestId: number; forecast: WeatherForecast }
  | { type: "search/failure"; requestId: number; error: AppError; cached?: WeatherForecast | null };

export function weatherReducer(state: WeatherState, action: WeatherAction): WeatherState {
  switch (action.type) {
    case "search/start":
      return {
        ...state,
        status: "loading",
        query: action.query,
        error: null,
        requestId: action.requestId,
      };
    case "search/success":
      if (action.requestId !== state.requestId) return state;
      return { ...state, status: "ready", forecast: action.forecast, error: null };
    case "search/failure":
      if (action.requestId !== state.requestId) return state;
      return {
        ...state,
        status: "error",
        error: action.error,
        forecast: action.cached ?? state.forecast,
      };
    default:
      return state;
  }
}
