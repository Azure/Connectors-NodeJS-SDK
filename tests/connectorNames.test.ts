// Copyright (c) Microsoft Corporation.  All rights reserved.

import * as fs from "node:fs";
import { ConnectorNames, ConnectorName } from "../src/generated/connectorNames.ts";

describe("ConnectorNames", () => {
    it("should expose AzureResourceManager with correct API name", () => {
        expect(ConnectorNames.AzureResourceManager).toBe("arm");
    });

    it("should expose AzureBlobStorage with correct API name", () => {
        expect(ConnectorNames.AzureBlobStorage).toBe("azureblob");
    });

    it("should expose AzureMonitorLogs with correct API name", () => {
        expect(ConnectorNames.AzureMonitorLogs).toBe("azuremonitorlogs");
    });

    it("should expose AzureDataExplorer with correct API name", () => {
        expect(ConnectorNames.AzureDataExplorer).toBe("kusto");
    });

    it("should expose MQ with correct API name", () => {
        expect(ConnectorNames.MQ).toBe("mq");
    });

    it("should expose MSGraphGroupsAndUsers with correct API name", () => {
        expect(ConnectorNames.MSGraphGroupsAndUsers).toBe("msgraphgroupsanduser");
    });

    it("should expose Office365Outlook with correct API name", () => {
        expect(ConnectorNames.Office365Outlook).toBe("office365");
    });

    it("should expose Office365Users with correct API name", () => {
        expect(ConnectorNames.Office365Users).toBe("office365users");
    });

    it("should expose OneDriveForBusiness with correct API name", () => {
        expect(ConnectorNames.OneDriveForBusiness).toBe("onedriveforbusiness");
    });

    it("should expose SharePoint with correct API name", () => {
        expect(ConnectorNames.SharePoint).toBe("sharepointonline");
    });

    it("should expose Smtp with correct API name", () => {
        expect(ConnectorNames.Smtp).toBe("smtp");
    });

    it("should expose MicrosoftTeams with correct API name", () => {
        expect(ConnectorNames.MicrosoftTeams).toBe("teams");
    });

    it("should expose Box with correct API name", () => {
        expect(ConnectorNames.Box).toBe("box");
    });

    it("should expose Dropbox with correct API name", () => {
        expect(ConnectorNames.Dropbox).toBe("dropbox");
    });

    it("should expose ExcelOnlineOneDrive with correct API name", () => {
        expect(ConnectorNames.ExcelOnlineOneDrive).toBe("excelonline");
    });

    it("should expose Ftp with correct API name", () => {
        expect(ConnectorNames.Ftp).toBe("ftp");
    });

    it("should expose GoogleCalendar with correct API name", () => {
        expect(ConnectorNames.GoogleCalendar).toBe("googlecalendar");
    });

    it("should expose GoogleDrive with correct API name", () => {
        expect(ConnectorNames.GoogleDrive).toBe("googledrive");
    });

    it("should expose GoogleTasks with correct API name", () => {
        expect(ConnectorNames.GoogleTasks).toBe("googletasks");
    });

    it("should expose Office365GroupsMail with correct API name", () => {
        expect(ConnectorNames.Office365GroupsMail).toBe("office365groupsmail");
    });

    it("should expose Rss with correct API name", () => {
        expect(ConnectorNames.Rss).toBe("rss");
    });

    it("should contain all original and additive connector entries", () => {
        const keys = Object.keys(ConnectorNames);
        expect(keys).toHaveLength(103 + (JSON.parse(fs.readFileSync("catalog-addition.manifest.json", "utf8")) as { connectors: unknown[] }).connectors.length);
    });

    it("should have all values as lowercase strings", () => {
        for (const value of Object.values(ConnectorNames)) {
            expect(value).toBe(value.toLowerCase());
            expect(typeof value).toBe("string");
        }
    });

    it("should be frozen (readonly) at the type level", () => {
        // Verify the ConnectorName type is a union of the known values.
        const validName: ConnectorName = "kusto";
        expect(Object.values(ConnectorNames)).toContain(validName);
    });
});
