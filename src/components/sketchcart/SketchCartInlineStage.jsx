import { SketchCartRiveProvider } from './SketchCartRiveProvider.jsx';
import SketchCartPlayground from './SketchCartPlayground.jsx';

export default function SketchCartInlineStage({
  compact = true,
  showInspectorByDefault = false,
}) {
  return (
    <SketchCartRiveProvider>
      <SketchCartPlayground
        compact={compact}
        showInspectorByDefault={showInspectorByDefault}
      />
    </SketchCartRiveProvider>
  );
}
