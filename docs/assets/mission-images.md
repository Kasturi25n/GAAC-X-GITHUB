# Mission images

Images in `public/images/missions/` used by the Missions explorer (`/missions`, `/missions/:id`).
Every file was cropped to 16:10, resized to 800×500 and re-encoded as WebP (all under 85 KB).
The credit shown on the detail page comes from the `image` field in `src/data/missions/<id>.ts`.

If a mission has no image, or a file fails to load, the UI shows a typographic placeholder.

## Licences

- **NASA**: NASA imagery is generally not copyrighted (public domain in the US). Under the
  [NASA Images and Media Usage Guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/),
  NASA should be credited as the source, and the images must not suggest NASA endorsement. NASA mission pages
  did not show a per-image artist credit for most of these files, so the credit is simply "NASA". Third-party
  material on NASA sites can carry other terms. Re-check before any commercial reuse.
- **ESA**: only images that ESA marks as **CC BY-SA 3.0 IGO** are used, with ESA's credit line copied exactly
  and "Cropped and resized" added because CC BY-SA requires changes to be indicated. Adaptations must be shared
  under the same licence ([licence text](https://creativecommons.org/licenses/by-sa/3.0/igo/)).
  Images under the "ESA Standard Licence" were **not** used.

| File | Mission | Source | Credit (as displayed) | Licence | Usage |
|---|---|---|---|---|---|
| jwst.webp | JWST | https://science.nasa.gov/mission/webb/ (og:image `jwst_artist_concept_0.png`) | NASA | Public domain (NASA guidelines) | Card + detail hero |
| soho.webp | SOHO | https://science.nasa.gov/mission/soho/ (`SOHO_20151202_1600.jpg`) | NASA (image as published on NASA’s SOHO mission page) | Public domain (NASA guidelines) | Card + detail hero |
| ace.webp | ACE | https://science.nasa.gov/mission/ace/ (`ace_1.jpg`) | NASA | Public domain (NASA guidelines) | Card + detail hero |
| dscovr.webp | DSCOVR | https://science.nasa.gov/mission/dscovr/ (`DSCOVR_768.jpg`) | NASA | Public domain (NASA guidelines) | Card + detail hero |
| wmap.webp | WMAP | https://science.nasa.gov/mission/wmap/ (`wmap-mission-9a656de-jpeg.webp`) | NASA/WMAP Science Team | Public domain (NASA guidelines) | Card + detail hero |
| imap.webp | IMAP | https://science.nasa.gov/mission/imap/ (`imap-spacecraft-still-03292023.png`) | NASA (image as published on NASA’s IMAP mission page) | Public domain (NASA guidelines) | Card + detail hero |
| roman.webp | Roman | https://science.nasa.gov/mission/roman-space-telescope/ (`Roman_BeautyPass2026-med.png`) | NASA | Public domain (NASA guidelines) | Card + detail hero |
| gaia.webp | Gaia | https://www.esa.int/ESA_Multimedia/Images/2020/12/The_colour_of_the_sky_from_Gaia_s_Early_Data_Release_3 | ESA/Gaia/DPAC; CC BY-SA 3.0 IGO. Acknowledgement: A. Moitinho. Cropped and resized. | CC BY-SA 3.0 IGO | Card + detail hero |
| euclid.webp | Euclid | https://www.esa.int/ESA_Multimedia/Images/2023/06/Euclid_spacecraft | ESA. Acknowledgement: Work performed by ATG under contract for ESA. CC BY-SA 3.0 IGO. Cropped and resized. | CC BY-SA 3.0 IGO | Card + detail hero |
| plato.webp | PLATO | https://www.esa.int/ESA_Multimedia/Images/2026/04/Plato_begins_its_journey_towards_L2_artist_impression | ESA. Acknowledgement: ATG Europe. CC BY-SA 3.0 IGO. Cropped and resized. | CC BY-SA 3.0 IGO | Card + detail hero |

## Missions without an image (placeholder shown)

| Mission | Reason |
|---|---|
| Planck | No CC BY-SA spacecraft image found. The ESA images checked were under the ESA Standard Licence. |
| Herschel | The spacecraft image checked (ESA/AOES Medialab) is under the ESA Standard Licence. |
| LISA Pathfinder | The ESA image checked ("LISA Pathfinder in space", ESA–C.Carreau) is under the ESA Standard Licence. |
| Vigil | The ESA image ("Space weather reporter Vigil in deep space") is under the ESA Standard Licence. |
| Aditya-L1 | ISRO imagery has no clear open licence. |
| SOLAR-1 (SWFO-L1) | The NOAA page's rendering is credited to BAE Space & Mission Systems, so its licence is unclear. |
