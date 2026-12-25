// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch
// SPDX-FileCopyrightText: 2026 Ronald Rink, https://d-fens.ch

// Architecture model of SpecVwr (C4, Structurizr DSL; REQ
// 37f868d0-a671-4a02-8316-0a46c52b3007) with the seven viewpoints of
// Rozanski and Woods, one view or more for each viewpoint (VP01 to VP07),
// after the mapping of the Architecture Model of SpecMgr (document
// 30983f27-f5aa-4d42-972e-5593f0c3ba09 of biz.dfch.SpecMgr, section 8.1).
// VP01 is the system context of TXT 096aa39b-899c-4bbc-905a-3f3ed160b56d;
// the realisation concept (task 19 of the project plan, feature
// feat-110-task-19-realisation-concept) describes all views. Export only
// locally (never a Structurizr cloud service or another public server)
// with scripts/export-architecture-view.sh.

workspace "SpecVwr" "Architecture model of SpecVwr, a viewer for SpecMgr docs in OpenCode 2." {

    !identifiers hierarchical

    model {
        businessAnalyst = person "Business analyst" "Finds and reads the docs of a project."
        architect = person "Architect" "Follows the references between the docs."
        tester = person "Tester" "Finds the requirements and use cases to test."
        maintainer = person "specmgr maintainer" "Defines the format of the SpecMgr docs." {
            tags "External"
        }

        aiProvider = softwareSystem "AI model provider" "Runs the AI model of the OpenCode chat. Gets no doc content from SpecVwr." {
            tags "External"
        }
        npmRegistry = softwareSystem "npm registry" "Public registry of the SpecVwr package (pinned version)." {
            tags "External"
        }
        logServer = softwareSystem "Log server" "Receives the logs (OTel export). Optional, only when the user switches it on." {
            tags "External"
        }

        group "Local computer (Linux or Windows)" {
            opencode = softwareSystem "OpenCode 2" "Terminal user interface for AI agents; hosts the SpecVwr plugin. Tested with 2.5.1." {
                tags "External"
            }

            specvwr = softwareSystem "SpecVwr" "OpenCode 2 plugin: shows the SpecMgr docs and their references in a table, read-only." {
                tui = container "TUI part" "Table, doc view, warnings and keys in the OpenCode TUI." "TypeScript, OpenTUI" {
                    // Layers (groups) of the layer model: TUI part, RPC
                    // (decided by the project lead on 2026-12-25, feat-110).
                    group "Layer TUI part" {
                        keys = component "Keys and commands" "Keyboard only: opens the view, moves, searches, opens a doc, copies a UUID." "TypeScript, OpenTUI keymap"
                        table = component "Table view" "Columns, selected row, warnings; one page fits the terminal. C1 proposed (open, QA 04c20099, 0.0040)." "TypeScript, OpenTUI TextTable"
                        rowQuery = component "Row query" "Searches, filters, sorts and pages all rows of the selected language." "TypeScript"
                        docView = component "Doc view" "Shows the content of one doc." "TypeScript, OpenTUI"
                        clipboardCopy = component "Clipboard copy" "Copies the UUID of a doc." "TypeScript"
                    }
                    group "Layer RPC (TUI part)" {
                        rpcClient = component "RPC client" "Calls the RPC specvwr with its location; retries on rpc.unavailable." "TypeScript, OpenCode client"
                    }
                }
                server = container "Server part" "Reads the docs and answers the TUI part through the RPC specvwr, per location." "TypeScript, Bun" {
                    // Layers (groups) of the layer model: RPC, server part,
                    // docs index, file system (feat-110).
                    group "Layer RPC (server part)" {
                        rpcHandler = component "RPC handler" "The RPC specvwr; checks that a requested path stays in the docs folder." "TypeScript, OpenCode RPC"
                    }
                    group "Layer server part" {
                        docsService = component "Docs service" "Opens the docs for a location: docs folder, index, cleaned rows and doc content." "TypeScript"
                        docsFolderResolver = component "Docs folder resolver" "SPECMGR_DOCS_DIR from the environment, else from the first .env upward, else docs." "TypeScript"
                        cleaning = component "Text cleaning" "Removes escape sequences, control, bidi and zero-width characters; marks a changed value." "TypeScript"
                        logger = component "Logger" "Log file on by default, log server only if switched on; ids, counts and errors, no doc content." "TypeScript, OpenTelemetry"
                        lintRunner = component "Lint runner" "specmgr lint for the opened doc, one call at a time. A3, optional (open, QA 04c20099, 0.0010)." "TypeScript, child process" {
                            tags "Optional"
                        }
                    }
                    group "Layer docs index" {
                        indexBuilder = component "Index builder" "Builds the docs index in memory each time the view is opened. B1 or B2 (open, QA 04c20099, 1.0010)." "TypeScript"
                        refExtractor = component "Reference extractor" "Typed and untyped references in Related Artifacts and in the free text." "TypeScript"
                        findings = component "Findings" "Warnings: invalid doc, missing referenced doc, missing language, unknown type, duplicate id, outside the layout." "TypeScript"
                    }
                    group "Layer file system" {
                        reader = component "Reader A1 light" "Frontmatter with a safe YAML parser, static fields, first H1 or SVG title." "TypeScript, yaml"
                        fileAccess = component "File access" "Lists and reads the files read-only, each file on its own, a limited number at the same time." "TypeScript"
                    }
                }
            }

            docsFolder = softwareSystem "SpecMgr docs folder" "Markdown and SVG docs of a project, on the file system." {
                tags "External" "Folder"
            }
            envFile = softwareSystem ".env file" "Holds SPECMGR_DOCS_DIR (default docs)." {
                tags "External" "File"
            }
            specmgrCli = softwareSystem "specmgr CLI" "Python command line tool of SpecMgr; reads and validates the docs." {
                tags "External"
            }
            specmgrMcp = softwareSystem "SpecMgr MCP server" "The only system that creates and changes the docs." {
                tags "External"
            }
            clipboard = softwareSystem "Clipboard" "Clipboard of the operating system." {
                tags "External"
            }
            logFiles = softwareSystem "Log files" "Logs in the folder from an environment variable, else in the current folder." {
                tags "External" "File"
            }
        }

        // Relationships of the software systems. They are defined before
        // the relationships of the containers, so that Structurizr does
        // not add implied relationships with other descriptions.
        businessAnalyst -> specvwr "Uses with the keyboard" "OpenCode TUI"
        architect -> specvwr "Uses with the keyboard" "OpenCode TUI"
        tester -> specvwr "Uses with the keyboard" "OpenCode TUI"
        opencode -> specvwr "Hosts; loads the server part lazily" "Plugin API, TUI API, RPC"
        specvwr -> docsFolder "Reads the docs (read-only), A1 (recommended)" "File system"
        specvwr -> specmgrCli "Calls specmgr lint for one doc, in the background, optional (A3)" "Process, PYTHONUTF8=1" {
            tags "Optional"
        }
        specvwr -> envFile "Reads SPECMGR_DOCS_DIR" "File system"
        specvwr -> clipboard "Copies the UUID of a doc" "Operating system"
        specvwr -> logFiles "Writes the log file (on by default)" "OTel, file"
        specvwr -> logServer "Sends logs, if switched on" "OTel, network" {
            tags "Optional"
        }
        specmgrCli -> docsFolder "Reads and validates the docs" "File system"
        specmgrMcp -> docsFolder "Creates and changes the docs (only system)" "File system"
        opencode -> aiProvider "Chat content (no doc content from SpecVwr)" "HTTPS"
        npmRegistry -> opencode "Installs SpecVwr" "npm"
        maintainer -> docsFolder "Defines the doc format" "SpecMgr doc format" {
            tags "Optional"
        }

        // Relationships of the containers (for the container view of the
        // Functional viewpoint, VP02, later).
        businessAnalyst -> specvwr.tui "Uses with the keyboard" "OpenCode TUI"
        architect -> specvwr.tui "Uses with the keyboard" "OpenCode TUI"
        tester -> specvwr.tui "Uses with the keyboard" "OpenCode TUI"
        opencode -> specvwr.tui "Hosts" "TUI API"
        opencode -> specvwr.server "Hosts; loads it lazily" "Plugin API"
        // The event filesystem.changed of OpenCode is in Vnext (QA
        // 9b4d0dec-48d9-4a7d-b383-fb94959b33e6, 1.0020), not in this model.
        specvwr.tui -> specvwr.server "Asks for the docs, per location" "RPC specvwr"
        specvwr.server -> docsFolder "Reads the docs (read-only), A1 (recommended)" "File system"
        specvwr.server -> specmgrCli "Calls specmgr lint for one doc, in the background, optional (A3)" "Process, PYTHONUTF8=1" {
            tags "Optional"
        }
        specvwr.tui -> clipboard "Copies the UUID of a doc" "Operating system"
        // The server part reads the .env file and writes the logs (TXT
        // 096aa39b, I4, I8, I9; QA 9b4d0dec-48d9-4a7d-b383-fb94959b33e6,
        // 7.0010; finding of the review of 2026-12-23).
        specvwr.server -> envFile "Reads SPECMGR_DOCS_DIR" "File system"
        specvwr.server -> logFiles "Writes the log file (on by default)" "OTel, file" {
            tags "Telemetry"
        }
        specvwr.server -> logServer "Sends logs, if switched on" "OTel, network" {
            tags "Optional" "Telemetry"
        }

        // Relationships of the components (VP02, VP05).
        businessAnalyst -> specvwr.tui.keys "Uses with the keyboard" "OpenCode TUI"
        architect -> specvwr.tui.keys "Uses with the keyboard" "OpenCode TUI"
        tester -> specvwr.tui.keys "Uses with the keyboard" "OpenCode TUI"
        specvwr.tui.keys -> specvwr.tui.table "Opens the view, moves, searches"
        specvwr.tui.keys -> specvwr.tui.docView "Opens a doc"
        specvwr.tui.keys -> specvwr.tui.clipboardCopy "Copies the UUID"
        specvwr.tui.table -> specvwr.tui.rowQuery "Gets the rows of a page"
        specvwr.tui.rowQuery -> specvwr.tui.rpcClient "Gets all rows of the selected language"
        specvwr.tui.docView -> specvwr.tui.rpcClient "Gets the content of one doc"
        specvwr.tui.clipboardCopy -> clipboard "Copies the UUID of a doc" "Operating system"
        specvwr.tui.rpcClient -> specvwr.server.rpcHandler "Asks for the docs, per location" "RPC specvwr"
        specvwr.server.rpcHandler -> specvwr.server.docsService "Asks for the rows or one doc"
        specvwr.server.docsService -> specvwr.server.docsFolderResolver "Gets the docs folder"
        specvwr.server.docsService -> specvwr.server.indexBuilder "Builds the index"
        specvwr.server.docsService -> specvwr.server.cleaning "Cleans each value of the response"
        specvwr.server.docsService -> specvwr.server.logger "Logs ids, counts and errors"
        specvwr.server.docsService -> specvwr.server.lintRunner "Asks for the lint result of the opened doc" {
            tags "Optional"
        }
        specvwr.server.logger -> specvwr.server.cleaning "Cleans each value before it is logged"
        specvwr.server.docsFolderResolver -> envFile "Reads SPECMGR_DOCS_DIR" "File system"
        specvwr.server.logger -> logFiles "Writes the log file (on by default)" "OTel, file" {
            tags "Telemetry"
        }
        specvwr.server.logger -> logServer "Sends logs, if switched on" "OTel, network" {
            tags "Optional" "Telemetry"
        }
        specvwr.server.lintRunner -> specmgrCli "Calls specmgr lint for one doc, in the background, optional (A3)" "Process, PYTHONUTF8=1" {
            tags "Optional"
        }
        specvwr.server.indexBuilder -> specvwr.server.reader "Reads each doc"
        specvwr.server.indexBuilder -> specvwr.server.refExtractor "Extracts the references"
        specvwr.server.indexBuilder -> specvwr.server.findings "Adds the findings"
        specvwr.server.reader -> specvwr.server.fileAccess "Reads the file"
        specvwr.server.fileAccess -> docsFolder "Reads the docs (read-only), A1 light" "File system"

        // From here on, Structurizr adds no implied relationships, so that
        // the information flow (VP03) and the libraries (VP05) do not
        // change the views of VP01 and VP02.
        !impliedRelationships false

        // Information flow (VP03): the arrows go in the direction of the
        // data; the structure of the data is the data model (TXT
        // 30490230-e764-49f3-acf1-45e597223d25).
        docsFolder -> specvwr.server.fileAccess "Files: Markdown, SVG with specmgr metadata" "File system" {
            tags "Information"
        }
        envFile -> specvwr.server.docsFolderResolver "SPECMGR_DOCS_DIR" "File system" {
            tags "Information"
        }
        specvwr.server.fileAccess -> specvwr.server.reader "File content (UTF-8)" {
            tags "Information"
        }
        specvwr.server.reader -> specvwr.server.indexBuilder "Variant: id, type, language, path, fields, title, body" {
            tags "Information"
        }
        specvwr.server.refExtractor -> specvwr.server.indexBuilder "Reference: target UUID, place, line, column" {
            tags "Information"
        }
        specvwr.server.findings -> specvwr.server.indexBuilder "Finding: kind, cell, detail, message" {
            tags "Information"
        }
        specvwr.server.indexBuilder -> specvwr.server.docsService "Docs index in memory only: Doc, Variant, Reference, Finding" {
            tags "Information"
        }
        specvwr.server.docsService -> specvwr.server.rpcHandler "All rows of the selected language, cleaned" {
            tags "Information"
        }
        specvwr.server.rpcHandler -> specvwr.tui "Rows and findings as JSON" "RPC specvwr" {
            tags "Information"
        }
        specvwr.server.docsService -> specvwr.server.logger "Log entries: ids, counts, errors; no doc content" {
            tags "Information"
        }
        specvwr.server.logger -> logFiles "Log records" "OTel, file" {
            tags "Information"
        }
        specvwr.server.logger -> logServer "Log records, if switched on" "OTel, network" {
            tags "Information" "Optional"
        }

        // Libraries (VP05): given by OpenCode or installed with the
        // package (TXT 7b899d46-8d99-465b-bbd2-f060d635b532, finding 1).
        pluginApi = softwareSystem "@opencode/plugin" "Plugin API, TUI API and RPC of OpenCode; a peer dependency, given by OpenCode." {
            tags "External" "Library"
        }
        opentui = softwareSystem "OpenTUI" "TUI components of OpenCode (TextTable, boxes, keymap); given by OpenCode." {
            tags "External" "Library"
        }
        yamlLib = softwareSystem "yaml 2.9.1" "YAML parser (YAML 1.1 mode), pinned exactly; no dependencies." {
            tags "External" "Library"
        }
        specvwr.tui.keys -> opentui "Uses" "npm, peer" {
            tags "Library"
        }
        specvwr.tui.table -> opentui "Uses" "npm, peer" {
            tags "Library"
        }
        specvwr.tui.rpcClient -> pluginApi "Uses" "npm, peer" {
            tags "Library"
        }
        specvwr.server.rpcHandler -> pluginApi "Uses" "npm, peer" {
            tags "Library"
        }
        specvwr.server.reader -> yamlLib "Uses" "npm" {
            tags "Library"
        }

        // Deployment (VP06, VP07). The practices are task 20 of the
        // project plan.
        local = deploymentEnvironment "Local" {
            computer = deploymentNode "Computer of the user" "Tested on Windows 11 and in WSL 2." "Windows 11 or Linux" {
                procEnv = infrastructureNode "Environment of the process" "SPECMGR_DOCS_DIR first; SPECVWR_LOG_DIR and the switch and address of the log server only from here or from the configuration of the user." "Environment variables"
                oc = deploymentNode "OpenCode 2" "Runs the plugin; the version that is current at the release." "OpenCode 2, Bun" {
                    ocInstance = softwareSystemInstance opencode
                    tuiInstance = containerInstance specvwr.tui
                    serverInstance = containerInstance specvwr.server
                }
                docsInstance = softwareSystemInstance docsFolder
                envInstance = softwareSystemInstance envFile
                logFilesInstance = softwareSystemInstance logFiles
                cliInstance = softwareSystemInstance specmgrCli
                clipboardInstance = softwareSystemInstance clipboard
            }
            internet = deploymentNode "Internet" "Outside the local computer." {
                npmInstance = softwareSystemInstance npmRegistry
                logServerInstance = softwareSystemInstance logServer
            }
            computer.oc.serverInstance -> computer.procEnv "Reads SPECMGR_DOCS_DIR and the log settings" "Environment variables"
        }
        containers = deploymentEnvironment "Containers" {
            computer = deploymentNode "Computer of the user" "One computer; the RPC between the containers goes over 127.0.0.1." "Windows 11 or Linux" {
                tuiBox = deploymentNode "Container of the TUI part" "OpenCode 2 with the TUI." "Container" {
                    tuiInstance = containerInstance specvwr.tui
                }
                serverBox = deploymentNode "Container of the server part" "OpenCode 2 with the server." "Container" {
                    serverInstance = containerInstance specvwr.server
                }
                docsInstance = softwareSystemInstance docsFolder
                envInstance = softwareSystemInstance envFile
                logFilesInstance = softwareSystemInstance logFiles
                cliInstance = softwareSystemInstance specmgrCli
                clipboardInstance = softwareSystemInstance clipboard
            }
        }
    }

    configuration {
        scope softwaresystem
    }

    views {
        systemContext specvwr "VP01-SystemContext" "Context viewpoint (VP01): system context of SpecVwr, first version, after the proof of concept." {
            include *
            include aiProvider npmRegistry specmgrMcp maintainer
            autoLayout lr
            properties {
                "viewpoint" "VP01"
            }
        }

        container specvwr "VP02-Containers" "Functional viewpoint (VP02): the TUI part and the server part of SpecVwr and their interfaces." {
            include *
            exclude "relationship.tag==Information"
            autoLayout lr
            properties {
                "viewpoint" "VP02"
            }
        }

        component specvwr.tui "VP02-Components-TuiPart" "Functional viewpoint (VP02): the components of the TUI part." {
            include *
            exclude "relationship.tag==Information"
            exclude "element.tag==Library"
            autoLayout lr
            properties {
                "viewpoint" "VP02"
                "structurizr.groups" "false"
            }
        }

        component specvwr.server "VP02-Components-ServerPart" "Functional viewpoint (VP02): the components of the server part." {
            include *
            exclude "relationship.tag==Information"
            exclude "element.tag==Library"
            autoLayout lr
            properties {
                "viewpoint" "VP02"
                "structurizr.groups" "false"
            }
        }

        component specvwr.server "VP03-InformationFlow" "Information viewpoint (VP03): the flow of the data, from the docs folder to the TUI part and the logs. The structure of the data is in TXT 30490230." {
            include specvwr.server.fileAccess specvwr.server.reader specvwr.server.indexBuilder specvwr.server.refExtractor specvwr.server.findings specvwr.server.docsService specvwr.server.rpcHandler specvwr.server.logger specvwr.server.docsFolderResolver
            include docsFolder envFile logFiles logServer specvwr.tui
            exclude "relationship.tag!=Information"
            autoLayout lr
            properties {
                "viewpoint" "VP03"
            }
        }

        dynamic specvwr "VP04-OpenView" "Concurrency viewpoint (VP04): the user opens the SpecVwr view; SpecVwr reads the docs again each time." {
            businessAnalyst -> specvwr.tui "Opens the SpecVwr view"
            specvwr.tui -> specvwr.server "Asks for all rows of the selected language, with its location; retries on rpc.unavailable while OpenCode loads the server part"
            specvwr.server -> envFile "Finds the docs folder: the environment, then the first .env upward, then docs"
            specvwr.server -> docsFolder "Lists and reads the files, each on its own, a limited number at the same time"
            specvwr.server -> logFiles "Logs counts, times and errors"
            specvwr.server -> specvwr.tui "All rows of the selected language, cleaned"
            autoLayout lr
            properties {
                "viewpoint" "VP04"
            }
        }

        component specvwr.tui "VP05-Modules-TuiPart" "Development viewpoint (VP05): the modules of the TUI part by layer, and the libraries." {
            include *
            exclude "relationship.tag==Information"
            exclude businessAnalyst architect tester clipboard
            autoLayout tb
            properties {
                "viewpoint" "VP05"
            }
        }

        component specvwr.server "VP05-Modules-ServerPart" "Development viewpoint (VP05): the modules of the server part by layer, and the libraries." {
            include *
            exclude "relationship.tag==Information"
            exclude docsFolder envFile logFiles logServer specmgrCli
            autoLayout tb
            properties {
                "viewpoint" "VP05"
            }
        }

        deployment * local "VP06-Deployment-Local" "Deployment viewpoint (VP06): SpecVwr in OpenCode 2 on the computer of the user." {
            include *
            exclude local.computer.procEnv
            autoLayout lr
            properties {
                "viewpoint" "VP06"
            }
        }

        deployment * containers "VP06-Deployment-Containers" "Deployment viewpoint (VP06): the TUI part and the server part in two containers on the same computer (QA 9b4d0dec, 7.0010)." {
            include *
            autoLayout lr
            properties {
                "viewpoint" "VP06"
            }
        }

        deployment * local "VP07-Operational" "Operational viewpoint (VP07): installation, configuration and logs of SpecVwr." {
            include local.computer.oc.serverInstance local.computer.oc.ocInstance local.computer.procEnv local.computer.envInstance local.computer.logFilesInstance local.internet.npmInstance local.internet.logServerInstance
            autoLayout lr
            properties {
                "viewpoint" "VP07"
            }
        }

        styles {
            element "Element" {
                background #ffffff
                color #000000
                stroke #000000
            }
            element "Person" {
                shape Person
            }
            element "Software System" {
                background #dddddd
            }
            element "External" {
                background #ffffff
                stroke #666666
            }
            element "Folder" {
                shape Folder
            }
            relationship "Relationship" {
                style solid
            }
            relationship "Optional" {
                style dashed
            }
            element "Library" {
                shape Component
            }
        }
    }

}
