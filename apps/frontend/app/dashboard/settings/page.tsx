"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { shopsApi, UpdateShopDto } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import {
  Loader2,
  Store,
  ExternalLink,
  Copy,
  AlertTriangle,
  Upload,
  X,
  Plus,
} from "lucide-react";
import { upload } from "@vercel/blob/client";
import { templateRegistry } from "@/templates";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SettingsPage() {
  const { token, activeShop, setActiveShop } = useAuth();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [logo, setLogo] = useState("");
  const [template, setTemplate] = useState("modern");
  const [templateConfig, setTemplateConfig] = useState<Record<string, any>>({});
  const [isLive, setIsLive] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isUploadingBanner, setIsUploadingBanner] = useState(false);

  const activeTemplate =
    templateRegistry[template] || templateRegistry["modern"];

  useEffect(() => {
    if (activeShop) {
      setName(activeShop.name);
      setDescription(activeShop.description || "");
      setLogo(activeShop.logo || "");
      setTemplate(activeShop.template || "modern");
      setTemplateConfig(activeShop.templateConfig || {});
      setIsLive(activeShop.isLive);
    }
  }, [activeShop]);

  const handleSave = async () => {
    if (!token || !activeShop) return;
    setIsSaving(true);

    try {
      const data: UpdateShopDto = {
        name,
        description: description || undefined,
        logo: logo || undefined,
        template,
        templateConfig,
      };
      const updatedShop = await shopsApi.update(activeShop.id, data, token);
      setActiveShop(updatedShop);
      toast.success("Settings saved successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to save settings",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const newBlob = await upload(file.name, file, {
        access: "public",
        handleUploadUrl: "/api/upload",
      });
      setLogo(newBlob.url);
      toast.success("Logo uploaded successfully!");
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Failed to upload logo");
    } finally {
      setIsUploading(false);
    }
  };

  const removeLogo = () => {
    setLogo("");
  };

  const handleBannerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingBanner(true);
    try {
      const newBlob = await upload(file.name, file, {
        access: "public",
        handleUploadUrl: "/api/upload",
      });
      setTemplateConfig((prev) => ({ ...prev, bannerImage: newBlob.url }));
      toast.success("Banner uploaded successfully!");
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Failed to upload banner");
    } finally {
      setIsUploadingBanner(false);
    }
  };

  const removeBanner = () => {
    setTemplateConfig((prev) => {
      const next = { ...prev };
      delete next.bannerImage;
      return next;
    });
  };

  const handleFeaturedUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    try {
      const newImages = [...(templateConfig.featuredImages || [])];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const newBlob = await upload(file.name, file, {
          access: "public",
          handleUploadUrl: "/api/upload",
        });
        newImages.push(newBlob.url);
      }
      setTemplateConfig((prev) => ({ ...prev, featuredImages: newImages }));
      toast.success("Featured images uploaded!");
    } catch (error) {
      console.error("Upload failed:", error);
      toast.error("Failed to upload images");
    } finally {
      setIsUploading(false);
    }
  };

  const removeFeaturedImage = (index: number) => {
    setTemplateConfig((prev) => ({
      ...prev,
      featuredImages: prev.featuredImages.filter(
        (_: any, i: number) => i !== index,
      ),
    }));
  };

  const handleToggleLive = async () => {
    if (!token || !activeShop) return;

    try {
      const updatedShop = await shopsApi.update(
        activeShop.id,
        { isLive: !isLive },
        token,
      );
      setIsLive(updatedShop.isLive);
      setActiveShop(updatedShop);
      toast.success(
        updatedShop.isLive
          ? "Your shop is now live!"
          : "Your shop is now offline",
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update status",
      );
    }
  };

  const storefrontUrl = activeShop
    ? `${window.location.origin}/store/${activeShop.slug}`
    : "";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(storefrontUrl);
    toast.success("Link copied to clipboard!");
  };

  if (!activeShop) {
    return null;
  }

  return (
    <div className="flex-1 space-y-4 p-8 pt-6 max-w-3xl">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
      </div>

      <div className="space-y-6">
        {/* Shop Status */}
        <Card>
          <CardHeader>
            <CardTitle>Shop Status</CardTitle>
            <CardDescription>
              Control whether your shop is visible to customers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <div
                    className={`h-2.5 w-2.5 rounded-full ${isLive ? "bg-green-500" : "bg-muted-foreground"}`}
                  />
                  <span className="font-medium text-base">
                    {isLive ? "Live" : "Offline"}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">
                  {isLive
                    ? "Your store is currently public."
                    : "Your store is currently private."}
                </div>
              </div>
              <Switch checked={isLive} onCheckedChange={handleToggleLive} />
            </div>

            {isLive && (
              <div className="mt-4 flex items-center gap-2">
                <div className="grid flex-1 gap-2">
                  <Label className="sr-only">Storefront URL</Label>
                  <Input
                    value={storefrontUrl}
                    readOnly
                    className="h-9 font-mono text-sm bg-muted/50"
                  />
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={copyToClipboard}
                >
                  <Copy className="h-4 w-4" />
                  <span className="sr-only">Copy</span>
                </Button>
                <Button type="button" size="sm" variant="outline" asChild>
                  <a
                    href={storefrontUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">Open</span>
                  </a>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Shop Details */}
        <Card>
          <CardHeader>
            <CardTitle>Shop Details</CardTitle>
            <CardDescription>
              Update your shop&apos;s basic information
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Shop Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="My Awesome Store"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell customers about your shop"
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="logo">Shop Logo</Label>
              <div className="flex items-center gap-4">
                {logo ? (
                  <div className="relative h-20 w-20 group">
                    <img
                      src={logo}
                      alt="Shop logo"
                      className="h-full w-full rounded-md object-cover border"
                    />
                    <button
                      type="button"
                      onClick={removeLogo}
                      className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ) : (
                  <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed border-muted-foreground/25 hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col items-center justify-center">
                      {isUploading ? (
                        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                      ) : (
                        <>
                          <Upload className="h-6 w-6 text-muted-foreground mb-1" />
                          <span className="text-[10px] text-muted-foreground text-center px-1">
                            Upload Logo
                          </span>
                        </>
                      )}
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      disabled={isUploading}
                    />
                  </label>
                )}
                <div className="flex-1">
                  <Input
                    id="logo"
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                    placeholder="Or paste image URL"
                  />
                  <p className="mt-1 text-xs text-muted-foreground">
                    Recommended: Square image, at least 200x200px
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-start">
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                Save Details
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Store Appearance */}
        <Card>
          <CardHeader>
            <CardTitle>Appearance & Design</CardTitle>
            <CardDescription>
              Customize how your storefront looks and feels
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <Label>Template</Label>
              <div className="grid grid-cols-2 gap-4">
                {Object.values(templateRegistry).map((t) => (
                  <div
                    key={t.id}
                    onClick={() => setTemplate(t.id)}
                    className={`cursor-pointer rounded-xl border-2 p-4 transition-all hover:border-primary/50 ${
                      template === t.id
                        ? "border-primary bg-primary/5"
                        : "border-muted"
                    }`}
                  >
                    <div className="font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {t.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {activeTemplate.schema.settings.some(
              (s) => s.id === "bannerImage",
            ) && (
              <div className="space-y-4">
                <Label>Feature Banner</Label>
                <div className="space-y-4">
                  {templateConfig.bannerImage ? (
                    <div className="relative aspect-21/9 w-full group">
                      <img
                        src={templateConfig.bannerImage}
                        alt="Shop banner"
                        className="h-full w-full rounded-lg object-cover border"
                      />
                      <button
                        type="button"
                        onClick={removeBanner}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex aspect-21/9 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/25 hover:bg-muted/50 transition-colors">
                      <div className="flex flex-col items-center justify-center">
                        {isUploadingBanner ? (
                          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        ) : (
                          <>
                            <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                            <span className="text-sm font-medium">
                              Upload Store Banner
                            </span>
                            <span className="text-xs text-muted-foreground mt-1">
                              Recommended: 1200x400px
                            </span>
                          </>
                        )}
                      </div>
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*"
                        onChange={handleBannerUpload}
                        disabled={isUploadingBanner}
                      />
                    </label>
                  )}
                </div>
              </div>
            )}

            {activeTemplate.schema.settings.some(
              (s) => s.id === "featuredImages",
            ) && (
              <div className="space-y-4">
                <Label>Featured Gallery</Label>
                <div className="grid grid-cols-4 gap-4">
                  {(templateConfig.featuredImages || []).map(
                    (url: string, index: number) => (
                      <div key={index} className="relative group aspect-square">
                        <img
                          src={url}
                          alt={`Featured ${index}`}
                          className="h-full w-full object-cover rounded-md border"
                        />
                        <button
                          type="button"
                          onClick={() => removeFeaturedImage(index)}
                          className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ),
                  )}
                  <label className="border-2 border-dashed border-muted-foreground/25 rounded-md aspect-square flex flex-col items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col items-center justify-center">
                      <Plus className="h-6 w-6 text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground mt-1">
                        Add Image
                      </span>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      multiple
                      onChange={handleFeaturedUpload}
                    />
                  </label>
                </div>
              </div>
            )}

            <div className="space-y-4">
              <Label htmlFor="accentColor">Accent Color</Label>
              <div className="flex items-center gap-3">
                <Input
                  id="accentColor"
                  type="color"
                  className="w-12 h-12 p-1"
                  value={templateConfig.accentColor || "#000000"}
                  onChange={(e) =>
                    setTemplateConfig((prev) => ({
                      ...prev,
                      accentColor: e.target.value,
                    }))
                  }
                />
                <Input
                  value={templateConfig.accentColor || "#000000"}
                  onChange={(e) =>
                    setTemplateConfig((prev) => ({
                      ...prev,
                      accentColor: e.target.value,
                    }))
                  }
                  className="max-w-[120px]"
                />
              </div>
            </div>

            <div className="flex justify-start">
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                Save Appearance
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-200 bg-red-50 dark:border-red-900 overflow-hidden">
          <CardHeader className="bg-red-50 dark:bg-red-900/10">
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
              <AlertTriangle className="h-5 w-5" />
              <CardTitle>Danger Zone</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6 bg-transparent">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-red-600 dark:text-red-400">
                  Delete Shop
                </p>
                <p className="text-sm text-muted-foreground">
                  Permanently delete this shop and all its data. This action
                  cannot be undone.
                </p>
              </div>
              <Button variant="destructive" disabled>
                Delete Shop
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
