
import pandas as pd


def calculate_indicators(data):
    """
    Calcule EMA 50, EMA 200, ATR 14 et ADX 14.

    Colonnes obligatoires :
    high, low, close

    Retourne un DataFrame enrichi.
    """

    required = ["high", "low", "close"]

    for column in required:
        if column not in data.columns:
            raise ValueError(f"Missing column: {column}")

    if len(data) < 200:
        raise ValueError("At least 200 candles are required.")

    df = data.copy()

    # EMA
    df["EMA50"] = df["close"].ewm(
        span=50, adjust=False
    ).mean()

    df["EMA200"] = df["close"].ewm(
        span=200, adjust=False
    ).mean()

    # True Range
    previous_close = df["close"].shift(1)

    tr = pd.concat(
        [
            df["high"] - df["low"],
            (df["high"] - previous_close).abs(),
            (df["low"] - previous_close).abs()
        ],
        axis=1
    ).max(axis=1)

    # ATR 14 (lissage de Wilder)
    df["ATR14"] = tr.ewm(
        alpha=1 / 14,
        adjust=False,
        min_periods=14
    ).mean()

    # Directional Movement
    up_move = df["high"].diff()
    down_move = -df["low"].diff()

    plus_dm = up_move.where(
        (up_move > down_move) & (up_move > 0), 0.0
    )

    minus_dm = down_move.where(
        (down_move > up_move) & (down_move > 0), 0.0
    )

    # Smoothed values
    atr = df["ATR14"]

    plus_di = 100 * plus_dm.ewm(
        alpha=1 / 14,
        adjust=False,
        min_periods=14
    ).mean() / atr

    minus_di = 100 * minus_dm.ewm(
        alpha=1 / 14,
        adjust=False,
        min_periods=14
    ).mean() / atr

    # ADX 14
    denominator = (plus_di + minus_di).replace(0, float("nan"))

    dx = 100 * (plus_di - minus_di).abs() / denominator

    df["ADX14"] = dx.ewm(
        alpha=1 / 14,
        adjust=False,
        min_periods=14
    ).mean()

    return df
