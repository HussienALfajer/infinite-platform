# 09: Warranty & Maintenance

[DECIDED D-18] Serial numbers already exist and form the base of the system.

| ID | Feature | Phase |
|---|---|---|
| WR-01 | **Serial-number registry**: imported from the warehouse (Excel), with model, production or batch data, and the sale channel (online, branch, dealer) | P1 |
| WR-02 | **Warranty check** by entering the serial number **or scanning the QR code on the device box** | P1 |
| WR-03 | **QR on every box**, which opens the device page, its manual, warranty activation and Infy | P1 |
| WR-04 | **Warranty activation** for devices bought from dealers or shops rather than the site. This builds a database of every end customer | P1 |
| WR-05 | **Automatic warranty activation** when an online order is delivered (serial attached at dispatch) | P1 |
| WR-06 | Dealers can activate the warranty when they sell ([16](16-b2b-dealer-portal.md)) | P1 |
| WR-07 | **Maintenance request**: choose the device, describe the problem, upload a photo or video, then track the ticket | P2 |
| WR-08 | **Self-diagnosis first**: Infy suggests quick fixes before a ticket is opened | P2 |
| WR-09 | Ticket lifecycle: received → diagnosis → repair → ready → delivered (or replaced) | P2 |
| WR-10 | Approved maintenance centers and technicians | P2 |
| WR-11 | Reminders before the warranty ends, with an extended-warranty offer if available | P2 |
| WR-12 | **Most frequent faults report** per product, which feeds purchasing and quality decisions | P2 |

Warranty lengths come from the product data (for example "سنتان", "7 سنوات", "كفالة شاملة"). Normalize them to a number of months plus a terms text ([18](18-product-data-import.md)).
