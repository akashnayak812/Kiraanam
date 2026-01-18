import { SettingsView } from '@/components/settings/settings-view'

export default function SettingsPage() {
    return (
        <div className="space-y-8 pb-8 h-[calc(100vh-100px)]">
            <div>
                <h1 className="text-4xl font-bold tracking-tight gradient-text mb-2">Settings</h1>
                <p className="text-slate-600">Manage your account settings and preferences</p>
            </div>
            <SettingsView />
        </div>
    )
}
