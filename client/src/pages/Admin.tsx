import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  useBanners, useCreateBanner, useDeleteBanner,
  useNews, useCreateNews, useDeleteNews,
  usePartners, useCreatePartner, useDeletePartner,
  useMentors, useCreateMentor, useDeleteMentor,
  useBranches, useCreateBranch, useDeleteBranch,
  useSocials, useCreateSocial, useDeleteSocial,
  useContent, useUpdateContent,
  useEnrollments
} from "@/hooks/use-content";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Trash2, Plus, LogOut, Star } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/use-language";
import { clearAdminAuth, getCurrentAdminPassword } from "@/lib/auth-storage";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useState } from "react";

export default function Admin() {
  const [, setLocation] = useLocation();
  const { t } = useLanguage();

  const handleLogout = () => {
    clearAdminAuth();
    setLocation("/login");
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <h1 className="text-4xl font-display font-bold">{t.adminPanel}</h1>
          <div className="flex gap-4 flex-wrap">
            <LanguageSwitcher />
            <Link href="/"><Button variant="outline">{t.viewSite}</Button></Link>
            <Button variant="destructive" onClick={handleLogout} data-testid="button-logout">{t.logout}</Button>
          </div>
        </div>

        <Tabs defaultValue="enrollments" className="space-y-8">
          <TabsList className="bg-muted p-1 rounded-xl h-auto flex-wrap gap-2">
            <TabsTrigger value="enrollments" className="rounded-lg">{t.applications}</TabsTrigger>
            <TabsTrigger value="banners" className="rounded-lg">{t.banners}</TabsTrigger>
            <TabsTrigger value="news" className="rounded-lg">{t.news}</TabsTrigger>
            <TabsTrigger value="mentors" className="rounded-lg">Mentors</TabsTrigger>
            <TabsTrigger value="partners" className="rounded-lg">{t.partners}</TabsTrigger>
            <TabsTrigger value="branches" className="rounded-lg">Branches</TabsTrigger>
            <TabsTrigger value="socials" className="rounded-lg">{t.socials}</TabsTrigger>
            <TabsTrigger value="content" className="rounded-lg">{t.content}</TabsTrigger>
            <TabsTrigger value="password" className="rounded-lg">{t.changePassword}</TabsTrigger>
          </TabsList>

          <TabsContent value="enrollments">
            <EnrollmentsManager />
          </TabsContent>
          <TabsContent value="banners">
            <BannersManager />
          </TabsContent>
          <TabsContent value="news">
            <NewsManager />
          </TabsContent>
          <TabsContent value="mentors">
            <MentorsManager />
          </TabsContent>
          <TabsContent value="partners">
            <PartnersManager />
          </TabsContent>
          <TabsContent value="branches">
            <BranchesManager />
          </TabsContent>
          <TabsContent value="socials">
            <SocialsManager />
          </TabsContent>
          <TabsContent value="content">
            <ContentManager />
          </TabsContent>
          <TabsContent value="password">
            <PasswordManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function EnrollmentsManager() {
  const { data: enrollments } = useEnrollments();

  return (
    <Card>
      <CardHeader><CardTitle>Applications ({enrollments?.length || 0})</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-4">
          {enrollments?.map((e) => (
            <div key={e.id} className="p-4 border rounded-lg flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">{e.name}</h3>
                <p className="font-medium text-primary">{e.phoneNumber}</p>
                <p className="text-muted-foreground">{e.location} • {e.experienceYears} years exp.</p>
                <p className="text-xs text-muted-foreground mt-1">{new Date(e.createdAt!).toLocaleString()}</p>
              </div>
              <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium uppercase">
                {e.status}
              </div>
            </div>
          ))}
          {enrollments?.length === 0 && <p className="text-muted-foreground text-center py-8">No applications yet.</p>}
        </div>
      </CardContent>
    </Card>
  );
}

function BannersManager() {
  const { data: banners } = useBanners();
  const { mutate: create } = useCreateBanner();
  const { mutate: del } = useDeleteBanner();
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    create(data, {
      onSuccess: () => {
        reset();
        toast({ title: "Created" });
      }
    });
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Add Banner</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("imageUrl", { required: true })} placeholder="Image URL (Unsplash or hosted)" />
            <Button type="submit"><Plus className="w-4 h-4 mr-2" /> Add</Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Existing Banners</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {banners?.map(b => (
            <div key={b.id} className="flex items-center gap-4 border p-2 rounded">
              <img src={b.imageUrl} className="w-16 h-10 object-cover rounded bg-muted" alt="" />
              <div className="flex-1 truncate">{b.imageUrl}</div>
              <Button variant="ghost" size="icon" onClick={() => del(b.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function NewsManager() {
  const { data: news } = useNews();
  const { mutate: create } = useCreateNews();
  const { mutate: del } = useDeleteNews();
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    create(data, { onSuccess: () => { reset(); toast({ title: "Posted" }); } });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
      <Card>
        <CardHeader><CardTitle>Post News</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("title", { required: true })} placeholder="Title" />
            <Input {...register("imageUrl")} placeholder="Image URL" />
            <Textarea {...register("content", { required: true })} placeholder="Content" />
            <Button type="submit">Post</Button>
          </form>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        {news?.map(n => (
          <Card key={n.id}>
            <CardHeader className="flex flex-row items-start justify-between">
              <CardTitle className="text-base">{n.title}</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => del(n.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-2">{n.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function MentorsManager() {
  const { data: mentors } = useMentors();
  const { mutate: create } = useCreateMentor();
  const { mutate: del } = useDeleteMentor();
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    create(data, { onSuccess: () => { reset(); toast({ title: "Added Mentor" }); } });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
      <Card>
        <CardHeader><CardTitle>Add Mentor</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("name", { required: true })} placeholder="Name" />
            <Input {...register("bio", { required: true })} placeholder="Bio" />
            <Input {...register("photoUrl", { required: true })} placeholder="Photo URL" />
            <Button type="submit">Add</Button>
          </form>
        </CardContent>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        {mentors?.map(m => (
          <Card key={m.id} className="flex flex-row overflow-hidden">
            <img src={m.photoUrl} className="w-24 object-cover" alt="" />
            <div className="p-4 flex-1">
              <div className="flex justify-between">
                <h3 className="font-bold">{m.name}</h3>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => del(m.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
              </div>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{m.bio}</p>
              <div className="flex items-center gap-1 mt-2 text-xs font-bold text-yellow-600">
                <Star className="w-3 h-3 fill-current" /> {Number(m.ratingAvg).toFixed(1)}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PartnersManager() {
  const { data: partners } = usePartners();
  const { mutate: create } = useCreatePartner();
  const { mutate: del } = useDeletePartner();
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    create(data, { onSuccess: () => { reset(); toast({ title: "Added Partner" }); } });
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Add Partner</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("name", { required: true })} placeholder="Partner Name" />
            <Input {...register("logoUrl", { required: true })} placeholder="Logo URL" />
            <Button type="submit">Add</Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-6 space-y-2">
          {partners?.map(p => (
            <div key={p.id} className="flex items-center gap-4 border p-2 rounded">
              <img src={p.logoUrl} className="w-10 h-10 object-contain bg-white rounded p-1" alt="" />
              <div className="flex-1 font-medium">{p.name}</div>
              <Button variant="ghost" size="icon" onClick={() => del(p.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function BranchesManager() {
  const { data: branches } = useBranches();
  const { mutate: create } = useCreateBranch();
  const { mutate: del } = useDeleteBranch();
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    create({ ...data, latitude: parseFloat(data.latitude), longitude: parseFloat(data.longitude) }, { 
      onSuccess: () => { reset(); toast({ title: "Added Branch" }); } 
    });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
      <Card>
        <CardHeader><CardTitle>Add Branch</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("name", { required: true })} placeholder="Branch Name" />
            <Input {...register("address", { required: true })} placeholder="Address" />
            <div className="grid grid-cols-2 gap-2">
              <Input {...register("latitude", { required: true })} placeholder="Lat" type="number" step="any" />
              <Input {...register("longitude", { required: true })} placeholder="Lng" type="number" step="any" />
            </div>
            <Input {...register("adminInfo", { required: true })} placeholder="Admin Info" />
            <Button type="submit">Add</Button>
          </form>
        </CardContent>
      </Card>
      <div className="space-y-4">
        {branches?.map(b => (
          <div key={b.id} className="border p-4 rounded-xl flex justify-between items-start">
            <div>
              <h3 className="font-bold">{b.name}</h3>
              <p className="text-sm text-muted-foreground">{b.address}</p>
              <p className="text-xs mt-1 font-mono">{b.latitude}, {b.longitude}</p>
              <p className="text-sm mt-2 text-primary">Admin: {b.adminInfo}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => del(b.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SocialsManager() {
  const { data: socials } = useSocials();
  const { mutate: create } = useCreateSocial();
  const { mutate: del } = useDeleteSocial();
  const { register, handleSubmit, reset } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    create(data, { onSuccess: () => { reset(); toast({ title: "Added Social" }); } });
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>Add Social Link</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register("platform", { required: true })} placeholder="Platform (e.g. Telegram)" />
            <Input {...register("url", { required: true })} placeholder="URL" />
            <Input {...register("icon", { required: true })} placeholder="Icon Name (Lucide)" />
            <Button type="submit">Add</Button>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="pt-6 space-y-2">
          {socials?.map(s => (
            <div key={s.id} className="flex items-center gap-4 border p-2 rounded">
              <div className="font-bold w-24">{s.platform}</div>
              <div className="flex-1 truncate text-xs text-muted-foreground">{s.url}</div>
              <Button variant="ghost" size="icon" onClick={() => del(s.id)}><Trash2 className="w-4 h-4 text-destructive" /></Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function ContentManager() {
  const { data: about } = useContent("about_us");
  const { mutate } = useUpdateContent();
  const { register, handleSubmit, setValue } = useForm();
  const { toast } = useToast();

  const onSubmit = (data: any) => {
    mutate({ key: "about_us", content: data.content }, {
      onSuccess: () => toast({ title: "Updated" })
    });
  };

  return (
    <Card>
      <CardHeader><CardTitle>Edit "About Us"</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Textarea 
            {...register("content", { required: true })} 
            className="min-h-[200px] font-mono" 
            defaultValue={about?.content} 
          />
          <Button type="submit">Save Changes</Button>
        </form>
      </CardContent>
    </Card>
  );
}

function PasswordManager() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, reset, watch } = useForm({
    defaultValues: { oldPassword: "", newPassword: "", confirmPassword: "", newUsername: "" }
  });

  const newPassword = watch("newPassword");

  const onSubmit = async (data: any) => {
    setIsLoading(true);

    // Import functions
    const { getStoredAdminPassword, changeAdminPassword, changeAdminUsername, setAdminAuth, getAdminAuth } = await import("@/lib/auth-storage");
    const currentPassword = getStoredAdminPassword();
    
    // Validate old password
    if (data.oldPassword !== currentPassword) {
      toast({ title: t.passwordChangeFailed, variant: "destructive" });
      setIsLoading(false);
      return;
    }

    // Change password if new password provided
    if (data.newPassword) {
      if (data.newPassword !== data.confirmPassword) {
        toast({ title: "Passwords don't match", variant: "destructive" });
        setIsLoading(false);
        return;
      }
      if (!changeAdminPassword(data.oldPassword, data.newPassword)) {
        toast({ title: t.passwordChangeFailed, variant: "destructive" });
        setIsLoading(false);
        return;
      }
      toast({ title: t.passwordChanged });
    }

    // Change username if new username provided
    if (data.newUsername) {
      if (!changeAdminUsername(data.oldPassword, data.newUsername)) {
        toast({ title: t.usernameChangeFailed, variant: "destructive" });
        setIsLoading(false);
        return;
      }
      toast({ title: t.usernameChanged });
    }

    reset();
    setIsLoading(false);
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>{t.changePassword}</CardTitle></CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.oldPassword}</label>
              <Input type="password" {...register("oldPassword", { required: true })} data-testid="input-old-password" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.newPassword}</label>
              <Input type="password" {...register("newPassword")} data-testid="input-new-password" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.confirmPassword}</label>
              <Input type="password" {...register("confirmPassword")} data-testid="input-confirm-password" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">{t.changeUsername}</label>
              <Input {...register("newUsername")} placeholder={t.newUsername} data-testid="input-new-username" />
            </div>
            <Button type="submit" disabled={isLoading} className="w-full" data-testid="button-save-changes">
              {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {t.save}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
