import { Button, Card, Input } from '@platform/ui';

export default function Page() {
  return (
    <main className="flex flex-col gap-4">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold">Mobile Scanner</h1>
          <p className="text-sm font-medium text-neutral-600">Scan barcodes / QR to check books.</p>
        </div>
        <Button variant="primary" size="sm">
          Sync
        </Button>
      </header>

      <Card variant="bordered" padding="md">
        <div className="flex flex-col gap-3">
          <Input label="ISBN / Barcode" placeholder="Scan or type" />
          <Button variant="secondary">Start Camera</Button>
          <p className="text-xs font-semibold text-neutral-600">
            Camera/flash controls will appear here. Use high-contrast overlays for guidance.
          </p>
        </div>
      </Card>
    </main>
  );
}
