import { StatusPipelinePage } from "@/POM/pageObjects/pages/StatusPage/StatusPipelinePage";
import { ConfigurePage } from "./index";
import { HomePage } from "../HomePage";


export class ConfigurePipelinePage extends ConfigurePage<StatusPipelinePage, HomePage> {
    triggersButton = () => this.page.getByRole("button", { name: "Triggers", exact: true });
    helpBuildAfterProject = () => this.page.locator("[helpurl='/descriptor/jenkins.triggers.ReverseBuildTrigger/help']");
    helpFirstParagraphBuidAfterProject = () =>
    this.page
        .locator(".jenkins-form-item")
        .filter({ has: this.helpBuildAfterProject() })
        .locator(".help p")
        .first();
    buildAfterProjectsCheckbox = () => this.page.getByText("Build after other projects are built");
    buildAfterProjectsField = () => this.page.locator("input[name='_.upstreamProjects']");
    
    async clickTriggersButton(): Promise<this> {
        await this.triggersButton().click();
        return this;
    };

    async clickBuildAfterProjectsCheckbox(): Promise<this> {
        await this.buildAfterProjectsCheckbox().click();
        return this;
    };

    async fillBuildAfterProjectsField(nameProject: string): Promise<this> {
        await this.buildAfterProjectsField().fill(nameProject);
        return this;
    };

    async clickHelpBuildAfterProject(): Promise<this> {
        await this.helpBuildAfterProject().click();
        return this;
    };

}
