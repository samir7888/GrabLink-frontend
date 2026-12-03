import type { Metadata } from "next";
import { SITE } from "@/lib/site";
export const metadata: Metadata = { title: "Legal, Copyright and Takedowns", alternates: { canonical: "/legal" } };
export default function Legal() {
  return (
    <div className="wrap block prose">
      <h1>Legal, copyright and takedowns</h1>
      <p>{SITE.name} is a tool that lets you save media you have the right to save. We do not host, store or index any media. Files are streamed from the original source to your browser.</p>
      <h2>Your responsibility</h2>
      <p>Only download content that you own, that is in the public domain, or that you have permission to download. Respect the terms of each platform and the rights of creators.</p>
      <h2>Copyright complaints</h2>
      <p>If you are a rights holder and believe this tool is being used to infringe your work, email us at <b>legal@yourdomain.com</b> with the link and proof of ownership. Replace this address before launch.</p>
      <h2>Privacy</h2>
      <p>We don't ask you to sign up. We process the links you submit only to fetch the media you request.</p>
    </div>
  );
}
