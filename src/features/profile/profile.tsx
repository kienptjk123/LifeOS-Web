'use client';
import { useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Moon, Sun, Layers, Check } from 'lucide-react';
import { Button } from '@/components/lifeos/button';
import {
  Card,
  Input,
  FormField,
  Select,
  SelectContent,
  SelectValue,
  SelectTrigger,
  SelectItem,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/lifeos';
import { useTheme } from '@/stores/theme';
import { localTime } from '@/lib/date';
import { initial, schema, profileKey, saveDraft, type ProfileData } from './model';
export function Profile() {
  const { dark, toggle } = useTheme();
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);
  const cache = useQueryClient();
  const key = profileKey('demo');
  const [profile, setProfile] = useState(() => cache.getQueryData<ProfileData>(key) ?? initial);
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileData>({ resolver: zodResolver(schema), defaultValues: profile });
  const save = useMutation({
    mutationFn: saveDraft,
    onSuccess: (data) => {
      cache.setQueryData(key, data);
      setProfile(data);
      reset(data);
    },
  });
  return (
    <main className="mx-auto max-w-2xl px-5 pb-12">
      <header className="flex items-center justify-between py-8 sm:py-12">
        <strong className="flex items-center gap-2 text-xl tracking-tight">
          <Layers className="rounded-lg bg-primary p-1.5 text-white" size={34} />
          LifeOS
        </strong>
        <Button variant="outline" aria-label="Đổi giao diện" onClick={toggle}>
          {dark ? <Sun /> : <Moon />}
        </Button>
      </header>
      <Card>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Hồ sơ cá nhân</h1>
          <p className="mt-2 text-sm text-muted-foreground">Bản thử nghiệm · Dữ liệu chỉ lưu trong phiên hiện tại.</p>
        </div>
        <div className="flex items-center gap-4 rounded-2xl bg-muted p-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary font-semibold text-white">
            {profile.name
              .split(/\s+/)
              .slice(0, 2)
              .map((w) => w[0])
              .join('')
              .toUpperCase()}
          </span>
          <div className="min-w-0">
            <strong className="block truncate">{profile.name}</strong>
            <p className="truncate text-sm text-muted-foreground">{profile.email}</p>
          </div>
        </div>
        <form
          className="grid gap-5"
          noValidate
          onSubmit={handleSubmit(async (data) => {
            if (!isSubmitting) await save.mutateAsync(data);
          })}
        >
          <FormField id="name" label="Tên hiển thị" error={errors.name?.message}>
            <Input {...register('name')} />
          </FormField>
          <FormField id="email" label="Email" error={errors.email?.message}>
            <Input type="email" {...register('email')} />
          </FormField>
          <Controller
            control={control}
            name="zone"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <FormField id="zone" label="Múi giờ">
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                </FormField>
                <SelectContent>
                  <SelectItem value="Asia/Ho_Chi_Minh">Việt Nam</SelectItem>
                  <SelectItem value="Asia/Tokyo">Tokyo</SelectItem>
                  <SelectItem value="Europe/London">London</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          <div className="flex flex-wrap justify-end gap-3 border-t pt-5">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" disabled={isSubmitting}>
                  Đặt lại
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle>Đặt lại biểu mẫu?</DialogTitle>
                <DialogDescription>Các chỉnh sửa chưa lưu sẽ bị bỏ.</DialogDescription>
                <DialogClose asChild>
                  <Button onClick={() => reset(profile)}>Xác nhận</Button>
                </DialogClose>
              </DialogContent>
            </Dialog>
            <Button type="submit" loading={isSubmitting}>
              <Check />
              Lưu thay đổi
            </Button>
          </div>
          {save.data && (
            <p role="status" className="text-right text-sm text-muted-foreground">
              Đã lưu lúc {localTime(save.data.saved, profile.zone)}
            </p>
          )}
        </form>
      </Card>
    </main>
  );
}
