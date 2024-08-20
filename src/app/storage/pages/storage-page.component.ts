import {Component, OnInit} from '@angular/core';
import {StorageService} from "@app/services/storage.service";
import {Subscription} from "rxjs";
import {RemoteEntry} from "@app/shared/models/remote-entry.model";
import {MenuItem, TreeNode} from "primeng/api";
import {ContextMenu} from "primeng/contextmenu";
import {DomSanitizer, SafeResourceUrl} from "@angular/platform-browser";

@Component({
    selector: 'lcms-lf-page',
    templateUrl: './storage-page.component.html'
})
export class LfPage implements OnInit {
    rootEntries: TreeNode[] = [];
    chartPlugins: any;
    fileChart: any;
    fileChartOptions: any;
    subscription: Subscription;
    contextMenuItems: MenuItem[];
    fileType: string;
    fileSrc: SafeResourceUrl;
    displayViewer: boolean = false;

    constructor(private storageService: StorageService,
                private sanitizer: DomSanitizer) {
    }

    ngOnInit(): void {
        this.load();
        this.initChart();
    }

    load(): void {
        this.storageService.findRootEntries().subscribe(
            (files: RemoteEntry[]) => {
                this.rootEntries = this.buildFileTree(files);
            },
            (error) => {
                console.error('Error loading root files:', error);
            }
        );
    }

    buildFileTree(entries: RemoteEntry[]): TreeNode[] {
        const map = new Map<string, TreeNode>();
        const roots: TreeNode[] = [];

        entries.forEach(entry => {
            const node: TreeNode = {
                data: entry,
                children: entry.folder ? [] : null,
                leaf: !entry.folder
            };
            map.set(entry.id, node);

            // if (entry.parentId) {
            //     const parentNode = map.get(entry.parentId);
            //     if (parentNode) {
            //         parentNode.children.push(node);
            //     }
            // } else {
            roots.push(node);
            // }
        });
        return roots;
    }

    onNodeExpand(event: any): void {
        console.log('onNodeExpand');
        const node = event.node;

        if (node.children && node.children.length === 0) {
            // Load children dynamically
            console.log('Selected Node:', node.data);

            this.storageService.findFolderEntries(node.data).subscribe(
                (children: RemoteEntry[]) => {
                    if (children.length > 0) {
                        // Convert the children to TreeNode format
                        const childNodes = this.buildFileTree(children);

                        // Assign the children to the expanded node
                        node.children = childNodes;

                        // Ensure change detection is aware of the update
                        node.expanded = true;
                    } else {
                        // If no children are found, mark the node as a leaf node
                        node.leaf = true;
                    }
                },
                (error) => {
                    console.error('Error loading child nodes:', error);
                }
            );
        }
    }

    onNodeSelect(event: any): void {
        const selectedNode = event.node;
        console.log('Selected Node:', selectedNode.data);

        // Perform any action you want with the selected node
        if (selectedNode.data.isContainer) {
            // Handle folder click
            console.log('Folder clicked:', selectedNode.data.name);
        } else {
            // Handle file click
            console.log('File clicked:', selectedNode.data.name);
        }
    }

    // onRowRightClick(event: MouseEvent, node: TreeNode): void {
    //     event.preventDefault();
    //     if (node.data.isContainer) {
    //         this.contextMenuItems = [
    //             {label: 'Open Folder', icon: 'pi pi-folder-open', command: () => this.openFolder(node)},
    //             {label: 'Delete Folder', icon: 'pi pi-trash', command: () => this.deleteFolder(node)}
    //         ];
    //     } else {
    //         this.contextMenuItems = [
    //             {label: 'Open File', icon: 'pi pi-file', command: () => this.viewFile(node)},
    //             {label: 'Download File', icon: 'pi pi-download', command: () => this.downloadFile(node)},
    //             {label: 'Delete File', icon: 'pi pi-trash', command: () => this.deleteFile(node)}
    //         ];
    //     }
    //     const contextMenu = document.querySelector('p-contextMenu') as any;
    //     contextMenu.show(event);
    // }

    onShowMenu(event: MouseEvent, contextMenu: ContextMenu, node: TreeNode): void {
        event.stopPropagation();
        event.preventDefault();
        console.log(node);
        if (node.data.folder) {
            this.contextMenuItems = [
                {label: 'Open Folder', icon: 'pi pi-folder-open', command: () => this.openFolder(node)},
                {label: 'Delete Folder', icon: 'pi pi-trash', command: () => this.deleteFolder(node)}
            ];
        } else {
            this.contextMenuItems = [
                {label: 'View File', icon: 'pi pi-file', command: () => this.viewFile(node)},
                {label: 'Download File', icon: 'pi pi-download', command: () => this.downloadFile(node)},
                {label: 'Delete File', icon: 'pi pi-trash', command: () => this.deleteFile(node)}
            ];
        }

        if (contextMenu?.model?.length !== 0) {
            contextMenu?.show(event);
        }
    }

    openFolder(node: TreeNode): void {
        console.log('Opening folder:', node.data.name);
    }

    deleteFolder(node: TreeNode): void {
        console.log('Deleting folder:', node.data.name);
    }

    viewFile(node: TreeNode): void {
        console.log('Opening file:', node.data.name);
        this.hideViewer();
        const mimeType = node.data.name.endsWith('.pdf') ? 'application/pdf' :
            node.data.name.endsWith('.png') ? 'image/png' :
                node.data.name.endsWith('.jpg') ? 'image/jpeg' :
                    'application/octet-stream';

        this.storageService.viewFile(node.data).subscribe(async (fileBlob) => {
            const fileType = this.getFileType(node.data.name);
            const blob = new Blob([fileBlob], {type: mimeType});
            const blobUrl = window.URL.createObjectURL(blob);
            this.fileSrc = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);
            this.fileType = fileType;
            // Wait for 500 milliseconds before opening the viewer
            this.showViewer();
        }, error => {
            console.error('Error fetching file', error);
        });
    }

    delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    getFileType(fileName: string): string {
        const extension = fileName.split('.').pop().toLowerCase();
        if (['jpg', 'jpeg', 'png', 'gif'].includes(extension)) {
            return 'image';
        } else if (extension === 'pdf') {
            return 'pdf';
        }
        return 'unknown';
    }

    showViewer(){
        this.displayViewer = true;
    }

   hideViewer(){
        this.displayViewer = false;
    }

    downloadFile(node: TreeNode): void {
        console.log('Downloading file:', node.data.name);
    }

    deleteFile(node: TreeNode): void {
        console.log('Deleting file:', node.data.name);
    }

    initChart() {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        this.chartPlugins = [
            {
                beforeDraw: function (chart: any) {
                    let ctx = chart.ctx;
                    let width = chart.width;
                    let height = chart.height;
                    let fontSize = 1.5;
                    let oldFill = ctx.fillStyle;

                    ctx.restore();
                    ctx.font = fontSize + 'rem sans-serif';
                    ctx.textBaseline = 'middle';

                    let text = 'Free Space';
                    let text2 = 50 + 'GB / ' + 80 + 'GB';
                    let textX = Math.round(
                        (width - ctx.measureText(text).width) / 2
                    );
                    let textY = (height + chart.chartArea.top) / 2.25;

                    let text2X = Math.round(
                        (width - ctx.measureText(text).width) / 2.1
                    );
                    let text2Y = (height + chart.chartArea.top) / 1.75;

                    ctx.fillStyle =
                        chart.config.data.datasets[0].backgroundColor[0];
                    ctx.fillText(text, textX, textY);
                    ctx.fillText(text2, text2X, text2Y);
                    ctx.fillStyle = oldFill;
                    ctx.save();
                },
            },
        ];

        this.fileChart = {
            datasets: [
                {
                    data: [300, 100],
                    backgroundColor: [
                        documentStyle.getPropertyValue('--primary-600'),
                        documentStyle.getPropertyValue('--primary-100'),
                    ],
                    hoverBackgroundColor: [
                        documentStyle.getPropertyValue('--primary-700'),
                        documentStyle.getPropertyValue('--primary-200'),
                    ],
                    borderColor: 'transparent',
                    fill: true,
                },
            ],
        };

        this.fileChartOptions = {
            animation: {
                duration: 0,
            },
            cutout: '90%',
            plugins: {
                legend: {
                    labels: {
                        color: textColor,
                    },
                },
            },
        };
    }

}

