import { useState } from 'react';
import { preview_Button as Button, preview_Select as Select, preview_SidePanel as SidePanel, preview_TextInput as TextInput, preview_FileUploader as FileUploader, preview_ProgressIndicator as ProgressIndicator, preview_PropertyList as PropertyList, preview_formatFileSize as formatFileSize, type UploadFile } from '@balxor/react';
import { preview_ComboBox as ComboBox, preview_MultiSelect as MultiSelect } from '@balxor/react';

// Pilot: Create incident, a multistep form in a side panel (PAT-006). The last step is a review step. All data is sample data.

const STEPS = [{ label: 'Details' }, { label: 'Evidence' }, { label: 'Review' }];
const SEVERITIES = ['Critical', 'High', 'Medium', 'Low'];
const ANALYSTS = [
  { id: 'an-01', label: 'Analyst Sample 01', description: 'Tier 1, Jakarta' },
  { id: 'an-02', label: 'Analyst Sample 02', description: 'Tier 2, Jakarta' },
  { id: 'an-03', label: 'Analyst Sample 03', description: 'Tier 2, Makassar' },
  { id: 'an-04', label: 'Analyst Sample 04', description: 'Incident lead, Jayapura' },
];
const HOSTS = Array.from({ length: 12 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0');
  return { id: `host-sample-${n}`, label: `host-sample-${n}`, description: `10.0.0.${10 + i + 1}` };
});

export function CreateIncident({ open, onClose, onCreate, alertName }: { open: boolean; onClose: () => void; onCreate: () => void; alertName?: string }) {
  const [step, setStep] = useState(0);
  const [title, setTitle] = useState('');
  const [severity, setSeverity] = useState('High');
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [assignee, setAssignee] = useState<string | null>(null);
  const [hosts, setHosts] = useState<string[]>([]);
  const [titleError, setTitleError] = useState(false);

  const close = () => {
    setStep(0);
    setTitle('');
    setFiles([]);
    setAssignee(null);
    setHosts([]);
    setTitleError(false);
    onClose();
  };
  const next = () => {
    if (step === 0 && !title.trim()) return setTitleError(true);
    setStep(step + 1);
  };

  return (
    <SidePanel
      open={open}
      onClose={close}
      title="Create incident"
      subtitle={alertName ? `From alert: ${alertName}` : 'Group related alerts and track the response.'}
      actions={
        <>
          <Button kind="secondary" size="lg" onClick={step === 0 ? close : () => setStep(step - 1)}>
            {step === 0 ? 'Cancel' : 'Back'}
          </Button>
          {step < STEPS.length - 1 ? (
            <Button kind="primary" size="lg" onClick={next}>
              Next
            </Button>
          ) : (
            <Button
              kind="primary"
              size="lg"
              onClick={() => {
                close();
                onCreate();
              }}
            >
              Create incident
            </Button>
          )}
        </>
      }
    >
      <div className="pilot-steps">
        <ProgressIndicator label="Create incident steps" steps={STEPS} current={step} onSelect={setStep} />
        {step === 0 && (
          <div className="pilot-steps__body">
            <TextInput
              label="Title"
              helperText="Say what happened and where, such as Credential theft on host-sample-01."
              value={title}
              invalid={titleError}
              invalidText="Enter a title."
              onChange={(e) => {
                setTitle(e.target.value);
                setTitleError(false);
              }}
            />
            <Select label="Severity" value={severity} onChange={(e) => setSeverity(e.target.value)}>
              {SEVERITIES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </Select>
            <ComboBox label="Assignee" items={ANALYSTS} value={assignee} onChange={setAssignee} placeholder="Type a name" helperText="Optional. Leave empty to assign later." />
            <MultiSelect label="Affected hosts" items={HOSTS} value={hosts} onChange={setHosts} filterable itemName="hosts" placeholder="Type a host name or IP address" />
          </div>
        )}
        {step === 1 && (
          <div className="pilot-steps__body">
            <FileUploader
              label="Evidence"
              description="JSON or log files, up to 5 MB each. Optional."
              accept={['.json', '.log']}
              acceptName="a JSON or log file"
              maxSize={5 * 1024 * 1024}
              multiple
              files={files}
              onAdd={(ok, bad) =>
                setFiles([
                  ...files,
                  ...ok.map((f, i) => ({ id: `${Date.now()}-${i}`, name: f.name, size: f.size, status: 'uploaded' as const })),
                  ...bad.map(({ file, error }, i) => ({ id: `${Date.now()}-x${i}`, name: file.name, size: file.size, status: 'error' as const, error })),
                ])
              }
              onRemove={(id) => setFiles(files.filter((f) => f.id !== id))}
            />
          </div>
        )}
        {step === 2 && (
          <div className="pilot-steps__body">
            <PropertyList
              items={[
                { label: 'Title', value: title },
                { label: 'Severity', value: severity },
                { label: 'Assignee', value: ANALYSTS.find((a) => a.id === assignee)?.label ?? 'Not assigned' },
                { label: 'Affected hosts', value: hosts.length ? hosts.join(', ') : 'None' },
                { label: 'Alert', value: alertName },
                {
                  label: 'Evidence',
                  value: files.filter((f) => f.status === 'uploaded').map((f) => `${f.name} (${formatFileSize(f.size)})`).join(', '),
                },
              ]}
            />
          </div>
        )}
      </div>
    </SidePanel>
  );
}
