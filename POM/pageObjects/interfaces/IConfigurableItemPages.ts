import { ItemType } from "@/POM/testData/jobInfoData";
import { ConfigureFolderPage } from "../pages/ConfigurePage/ConfigureFolderPage";
import { ConfigureFreestylePage } from "../pages/ConfigurePage/ConfigureFreestylePage";
import { ConfigureMultibranchPipelinePage } from "../pages/ConfigurePage/ConfigureMultibranchPipelinePage";
import { ConfigureMultiConfigurationPage } from "../pages/ConfigurePage/ConfigureMultiConfigurationProjectPage";
import { ConfigureOrganizationFolderPage } from "../pages/ConfigurePage/ConfigureOrganizationFolderPage";
import { ConfigurePipelinePage } from "../pages/ConfigurePage/ConfigurePipelinePage";

  export interface IConfigurableItemPages {
    [ItemType.FreestyleProject]: { 
        configurePage: () => ConfigureFreestylePage; 
    } 
    [ItemType.Pipeline]: { 
        configurePage: () => ConfigurePipelinePage; 
    }
    [ItemType.MultiConfigurationProject]: { 
        configurePage: () => ConfigureMultiConfigurationPage; 
    }   
    [ItemType.Folder]: { 
        configurePage: () => ConfigureFolderPage; 
    } 
    [ItemType.MultibranchPipeline]: { 
        configurePage: () => ConfigureMultibranchPipelinePage; 
    }
    [ItemType.OrganizationFolder]: { 
        configurePage: () => ConfigureOrganizationFolderPage; 
    }
}