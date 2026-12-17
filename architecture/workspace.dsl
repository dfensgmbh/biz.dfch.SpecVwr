// SPDX-License-Identifier: AGPL-3.0-only
// SPDX-FileCopyrightText: 2026 Irene Hofstetter, https://d-fens.ch
// SPDX-FileCopyrightText: 2026 Ronald Rink, https://d-fens.ch

// Architecture model of SpecVwr (C4, Structurizr DSL; REQ
// 37f868d0-a671-4a02-8316-0a46c52b3007). This version has the Context
// viewpoint (VP01) only: the system context of TXT
// 096aa39b-899c-4bbc-905a-3f3ed160b56d after the proof of concept (TXT
// 57546c95-4db4-4221-abaf-336607ce7b5e). The other viewpoints follow with
// task 19 of the project plan. Export only locally (never a Structurizr
// cloud service or another public server) with
// scripts/export-architecture-view.sh.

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
                tui = container "TUI part" "Table, doc view, warnings and keys in the OpenCode TUI." "TypeScript, OpenTUI"
                server = container "Server part" "Reads the docs and answers the TUI part through the RPC specvwr, per location." "TypeScript, Bun"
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
        opencode -> specvwr "Hosts; loads the server part lazily; event filesystem.changed (candidate)" "Plugin API, TUI API, RPC"
        specvwr -> docsFolder "Reads the docs (read-only), A1 (recommended)" "File system"
        specvwr -> specmgrCli "Calls specmgr lint for one doc, in the background, optional (A3)" "Process, PYTHONUTF8=1" {
            tags "Optional"
        }
        specvwr -> envFile "Reads SPECMGR_DOCS_DIR" "File system"
        specvwr -> clipboard "Copies the UUID of a doc" "Operating system"
        specvwr -> logFiles "Writes logs, if switched on" "OTel, file"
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
        opencode -> specvwr.server "Event filesystem.changed (candidate)" "Event" {
            tags "Optional"
        }
        specvwr.tui -> specvwr.server "Asks for the docs, per location" "RPC specvwr"
        specvwr.server -> docsFolder "Reads the docs (read-only), A1 (recommended)" "File system"
        specvwr.server -> specmgrCli "Calls specmgr lint for one doc, in the background, optional (A3)" "Process, PYTHONUTF8=1" {
            tags "Optional"
        }
        specvwr.tui -> clipboard "Copies the UUID of a doc" "Operating system"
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
        }
    }

}
