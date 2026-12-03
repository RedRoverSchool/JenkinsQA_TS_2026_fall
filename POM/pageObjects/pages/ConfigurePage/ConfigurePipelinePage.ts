import { ConfigurePage } from "./ConfigurePage";
import { StatusPipelinePage } from "@/POM/pageObjects/pages/StatusPage/StatusPipelinePage";


export class ConfigurePipelinePage extends ConfigurePage<StatusPipelinePage> {
    triggersButton = () => this.page.getByRole("button", { name: "Triggers", exact: true });
    helpBuildAfterProject = () => this.page.locator("[helpurl='/descriptor/jenkins.triggers.ReverseBuildTrigger/help']");
    helpFirstParagraphBuidAfterProject = () => this.page.locator(".help-area .help p").first();
    buildAfterProjectsCheckbox = () => this.page.getByText("Build after other projects are built");
    buildAfterProjectsField = () => this.page.locator("input[name='_.upstreamProjects']");
    
    async clickTriggersButton(): Promise<this> {
        await this.triggersButton().click();
        return this;
    };

    async getTextHelpFirstParagraphBuidAfterProject(): Promise<this> {
        await this.helpFirstParagraphBuidAfterProject().innerText();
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

}
