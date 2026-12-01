
import MetaTrader5 as mt5
import pandas as pd


def get_market_data(symbol="XAUUSD", count=500):
    """
    Récupère les dernières bougies M1 clôturées
    depuis le terminal MetaTrader 5.

    Aucun ordre n'est envoyé.
    """

    if count < 200:
        raise ValueError("At least 200 candles are required.")

    # Connexion au terminal MT5
    if not mt5.initialize():
        raise ConnectionError(
            f"MT5 initialization failed: {mt5.last_error()}"
        )

    try:
        # Vérifier le symbole
        if not mt5.symbol_select(symbol, True):
            raise ValueError(
                f"Symbol unavailable in MT5: {symbol}"
            )

        # Récupérer uniquement les bougies clôturées
        rates = mt5.copy_rates_from_pos(
            symbol,
            mt5.TIMEFRAME_M1,
            1,
            count
        )

        if rates is None or len(rates) == 0:
            raise RuntimeError(
                f"No market data available: {mt5.last_error()}"
            )

        df = pd.DataFrame(rates)

        # Convertir le temps en UTC
        df["time"] = pd.to_datetime(
            df["time"],
            unit="s",
            utc=True
        )

        # Vérifier les données essentielles
        required = ["time", "open", "high", "low", "close"]

        if df[required].isnull().any().any():
            raise ValueError("Invalid market data detected.")

        return df

    finally:
        mt5.shutdown()


if __name__ == "__main__":
    try:
        market = get_market_data("XAUUSD", 500)

        print("Market data successfully retrieved.")
        print(market.tail())

    except Exception as error:
        print("ERROR:", error)
