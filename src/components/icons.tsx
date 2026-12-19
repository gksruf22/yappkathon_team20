import { ICONS } from "@/lib/pixelart";
import { PixelSprite } from "./PixelSprite";

const make = (name: keyof typeof ICONS, px = 2) =>
  function PixelIcon() {
    return <PixelSprite sprite={ICONS[name]} px={px} className="shrink-0" />;
  };

export const BackIcon = make("back");
export const PlusIcon = make("plus", 3);
export const CloseIcon = make("close");
export const MailIcon = make("mail");
export const SproutIcon = make("sprout");
export const BoxIcon = make("box");
export const LockIcon = make("lock");
export const SoundIcon = ({ on }: { on: boolean }) => <PixelSprite sprite={ICONS[on ? "soundOn" : "soundOff"]} px={2} className="shrink-0" />;
export const DownloadIcon = make("download");
export const UserIcon = make("user");
