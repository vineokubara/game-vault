import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';
import type { User } from '@/types';
import { router, useForm } from '@inertiajs/react';
import {
    ChangeEvent,
    FormEventHandler,
    useEffect,
    useRef,
    useState,
} from 'react';

export default function UpdateAvatarForm({
    user,
    className = '',
}: {
    user: User;
    className?: string;
}) {
    const fileInput = useRef<HTMLInputElement>(null);
    const { data, setData, post, processing, errors, reset } = useForm({
        avatar: null as File | null,
    });
    const [preview, setPreview] = useState<string | null>(null);
    const [removing, setRemoving] = useState(false);

    useEffect(() => {
        if (!data.avatar) {
            setPreview(null);
            return;
        }

        const previewUrl = URL.createObjectURL(data.avatar);
        setPreview(previewUrl);

        return () => URL.revokeObjectURL(previewUrl);
    }, [data.avatar]);

    function selectFile(event: ChangeEvent<HTMLInputElement>) {
        setData('avatar', event.target.files?.[0] ?? null);
    }

    function clearSelection() {
        reset('avatar');
        if (fileInput.current) {
            fileInput.current.value = '';
        }
    }

    function removeAvatar() {
        setRemoving(true);
        router.delete(route('profile.avatar.destroy'), {
            preserveScroll: true,
            onFinish: () => setRemoving(false),
        });
    }

    const submit: FormEventHandler = (event) => {
        event.preventDefault();

        post(route('profile.avatar'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => clearSelection(),
        });
    };

    const avatarSource = preview ?? user.avatar_url ?? null;
    const initial = user.name.trim().charAt(0).toUpperCase() || 'U';

    return (
        <section className={className}>
            <header>
                <h2 className="text-lg font-medium text-neutral-100">
                    Profile Photo
                </h2>

                <p className="mt-1 text-sm text-neutral-400">
                    Upload a picture to personalize your account.
                </p>
            </header>

            <form onSubmit={submit} className="mt-6 space-y-4">
                <div className="flex items-center gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-800 text-2xl font-semibold text-neutral-300">
                        {avatarSource ? (
                            <img
                                src={avatarSource}
                                alt="Avatar preview"
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            initial
                        )}
                    </div>

                    <div className="flex flex-col gap-2">
                        <input
                            ref={fileInput}
                            type="file"
                            accept=".jpg,.jpeg,.png,.webp"
                            onChange={selectFile}
                            className="block text-sm text-neutral-400 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-600 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-indigo-700"
                        />

                        {(data.avatar || user.avatar_url) && (
                            <SecondaryButton
                                onClick={
                                    data.avatar ? clearSelection : removeAvatar
                                }
                                disabled={removing}
                                className="w-fit"
                            >
                                Remove photo
                            </SecondaryButton>
                        )}
                    </div>
                </div>

                <InputError message={errors.avatar} />

                <PrimaryButton disabled={processing || !data.avatar}>
                    Upload photo
                </PrimaryButton>
            </form>
        </section>
    );
}
