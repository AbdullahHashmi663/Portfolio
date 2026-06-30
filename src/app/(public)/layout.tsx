import AudioPlayer from "@/components/ui/AudioPlayer";
import ScrollToTop from "@/components/ui/ScrollToTop";
import Navbar from "@/components/ui/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";

/**
 * PublicLayout
 * 
 * Provides the main site's interactive UI elements like the 3D-oriented 
 * Navbar, custom cursor, and background audio. These are excluded from 
 * the admin and login sections for a cleaner utility-focused experience.
 */
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <AudioPlayer />
      <ScrollToTop />
      {children}
    </>
  );
}
