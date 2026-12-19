import { PixelSprite, SPRITES } from "./PixelSprite";

/** 넓은 화면(900px~)에서만 보이는 양옆 픽셀 장식. 가운데 앱 한 줄은 가리지 않는다. */
export function SideScenery() {
  return (
    <div aria-hidden="true" className="side-scenery">
      <PixelSprite sprite={SPRITES.moon} px={6} className="scenery-moon" />
      <div className="scenery-left">
        <span className="snow-mound" />
        <PixelSprite sprite={SPRITES.reindeer} px={5} />
        <PixelSprite sprite={SPRITES.tree} px={9} />
      </div>
      <div className="scenery-right">
        <span className="snow-mound" />
        <PixelSprite sprite={SPRITES.snowman} px={7} />
        <PixelSprite sprite={SPRITES.tree} px={6} />
        <PixelSprite sprite={SPRITES.gingerbread} px={4} />
      </div>
    </div>
  );
}
