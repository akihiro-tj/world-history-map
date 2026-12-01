// デプロイ時にハッシュ付きで R2 に置くアセットの論理名（public/ からの相対パス）
export const BASEMAP_ASSET = "data/basemap.pmtiles";
export const PLACES_ASSET = "data/places.json";
export const LOGICAL_ASSET_PATHS = [BASEMAP_ASSET, PLACES_ASSET] as const;
