"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import {Button, Description, FieldError, Form, Input, Label, TextField} from "@heroui/react";
import { authClient } from '@/lib/auth-client';

const SignInPage = () => {
    const router = useRouter();

    const onSubmit = async (e) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const email = String(formData.get("email") || "").trim();
      const password = String(formData.get("password") || "");

      try {
        const { error } = await authClient.signIn.email({ email, password, callbackURL: "/" });
        if (error) {
          alert(error.message || "Unable to sign in.");
          return;
        }

        router.replace("/");
        router.refresh();
      } catch (error) {
        alert(error.message || "Unable to sign in. Please try again.");
      }
    };


const login = async () => {
  try {
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: "/" });
    if (error) alert(error.message || "Unable to sign in with Google.");
  } catch (error) {
    alert(error.message || "Unable to sign in with Google. Please try again.");
  }
};




    return (
        <div className='flex justify-center'>
            <Form className="flex w-96 flex-col gap-4" onSubmit={onSubmit}>
      <TextField
        isRequired
        name="email"
        type="email"
        validate={(value) => {
          if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
            return "Please enter a valid email address";
          }
          return null;
        }}
      >
        <Label>Email</Label>
        <Input placeholder="john@example.com" />
        <FieldError />
      </TextField>
      <TextField
        isRequired
        minLength={8}
        name="password"
        type="password"
        validate={(value) => {
          if (value.length < 8) {
            return "Password must be at least 8 characters";
          }
          if (!/[A-Z]/.test(value)) {
            return "Password must contain at least one uppercase letter";
          }
          if (!/[0-9]/.test(value)) {
            return "Password must contain at least one number";
          }
          return null;
        }}
      >
        <Label>Password</Label>
        <Input placeholder="Enter your password" />
        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
        <FieldError />
      </TextField>
      <div className="flex gap-2">
        <Button type="submit">
          Submit
        </Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </div>
      <Button type="button" onClick={login}>Google Sign In</Button>
    </Form>

        </div>
    );
};

export default SignInPage
