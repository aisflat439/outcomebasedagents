import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { App } from "aws-cdk-lib";
import { Match, Template } from "aws-cdk-lib/assertions";
import { beforeAll, describe, expect, it } from "vitest";
import { MarketingStack } from "../lib/marketing-stack.ts";

let template: Template;

beforeAll(() => {
  const app = new App();
  const stack = new MarketingStack(app, "Test", {
    env: { account: "123456789012", region: "us-east-1" },
    siteDir: mkdtempSync(join(tmpdir(), "site-")),
  });
  template = Template.fromStack(stack);
});

describe("MarketingStack", () => {
  it("blocks all public access to the bucket", () => {
    template.hasResourceProperties("AWS::S3::Bucket", {
      PublicAccessBlockConfiguration: {
        BlockPublicAcls: true,
        BlockPublicPolicy: true,
        IgnorePublicAcls: true,
        RestrictPublicBuckets: true,
      },
    });
  });

  it("issues a DNS-validated certificate for the domain", () => {
    template.hasResourceProperties("AWS::CertificateManager::Certificate", {
      DomainName: "outcomebasedagents.com",
      ValidationMethod: "DNS",
    });
  });

  it("serves the domain over HTTPS with the certificate", () => {
    template.hasResourceProperties("AWS::CloudFront::Distribution", {
      DistributionConfig: Match.objectLike({
        Aliases: ["outcomebasedagents.com"],
        DefaultRootObject: "index.html",
        ViewerCertificate: Match.objectLike({ AcmCertificateArn: Match.anyValue() }),
        DefaultCacheBehavior: Match.objectLike({ ViewerProtocolPolicy: "redirect-to-https" }),
      }),
    });
  });

  it("points the domain at CloudFront for IPv4 and IPv6", () => {
    for (const Type of ["A", "AAAA"]) {
      template.hasResourceProperties("AWS::Route53::RecordSet", {
        Name: "outcomebasedagents.com.",
        Type,
        AliasTarget: Match.objectLike({ DNSName: Match.anyValue() }),
      });
    }
  });

  it("serves the 404 page with a 404 status for missing pages", () => {
    template.hasResourceProperties("AWS::CloudFront::Distribution", {
      DistributionConfig: Match.objectLike({
        CustomErrorResponses: Match.arrayWith([
          Match.objectLike({ ErrorCode: 403, ResponseCode: 404, ResponsePagePath: "/404.html" }),
          Match.objectLike({ ErrorCode: 404, ResponseCode: 404, ResponsePagePath: "/404.html" }),
        ]),
      }),
    });
  });

  it("rewrites clean URLs to index.html with a viewer-request function", () => {
    template.hasResourceProperties("AWS::CloudFront::Function", {
      FunctionConfig: Match.objectLike({ Runtime: "cloudfront-js-2.0" }),
    });
    template.hasResourceProperties("AWS::CloudFront::Distribution", {
      DistributionConfig: Match.objectLike({
        DefaultCacheBehavior: Match.objectLike({
          FunctionAssociations: [Match.objectLike({ EventType: "viewer-request" })],
        }),
      }),
    });
  });

  it("outputs the site URL", () => {
    expect(template.findOutputs("Url").Url.Value).toBe("https://outcomebasedagents.com");
  });
});
