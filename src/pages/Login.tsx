import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { type AxiosResponse } from "axios";
import * as z from "zod";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { TLoginResponese } from "@/types";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router";
const formSchema = z.object({
  email: z.email("請輸入信箱格式！！！"),
  password: z.string().nonempty("密碼不能空白喔！！！"),
});

type TLoginSchema = z.infer<typeof formSchema>;

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { VITE_BASE_URL } = import.meta.env;
  const { reset, handleSubmit, control } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: TLoginSchema) {
    // 登入:/v2/admin/signin
    setLoading(true);
    try {
      const res: AxiosResponse<TLoginResponese> = await axios.post(
        `${VITE_BASE_URL}/v2/admin/signin`,
        {
          username: data.email,
          password: data.password,
        }
      );
      const { token, expired } = res.data;
      document.cookie = `token=${token};expired=${new Date(expired)}`;
      axios.defaults.headers.common.Authorization = token;
      navigate("/dashboard");
    } catch (error) {
      alert(`登入失敗：${error}`);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <Card className="w-full sm:max-w-md">
          <CardHeader>
            <CardTitle>Hexschool React Week2 Assigment</CardTitle>
            <CardDescription>還沒想好電商主題</CardDescription>
          </CardHeader>
          <CardContent>
            <form id="login-form" onSubmit={handleSubmit(onSubmit)}>
              <FieldGroup>
                <Controller
                  name="email"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="email">Email</FieldLabel>
                      <Input
                        {...field}
                        id="email"
                        aria-invalid={fieldState.invalid}
                        placeholder="請輸入信箱"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="password"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <Input
                        {...field}
                        id="password"
                        placeholder="請輸入密碼"
                        type="password"
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </FieldGroup>
            </form>
          </CardContent>
          <CardFooter>
            <Field orientation="horizontal">
              <Button type="button" variant="outline" onClick={() => reset()}>
                Reset
              </Button>
              <Button
                type="submit"
                form="login-form"
                disabled={loading}
                className={cn(
                  `${loading ? " pointer-events-none" : " pointer-events-auto"}`
                )}
              >
                {loading ? "Waiting ..." : "Submit"}
              </Button>
            </Field>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
