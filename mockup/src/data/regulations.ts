import type { OptionDef, Programme, RegulationSet } from '@/types';

export const PROGRAMMES: Programme[] = [
  {
    id: 'msc-cs',
    label: 'Khoa Y học',
    description: 'Đào tạo và nghiên cứu y khoa',
    thesisTypes: ['Khóa luận Thạc sĩ', 'Báo cáo Đồ án', 'Luận văn'],
    languages: ['Tiếng Anh', 'Tiếng Đức', 'Tiếng Pháp'],
    years: ['2023', '2024', '2025'],
  },
  {
    id: 'ma-hist',
    label: 'Khoa Y tế Công cộng',
    description: 'Y tế công cộng và y học dự phòng',
    thesisTypes: ['Khóa luận Thạc sĩ', 'Hồ sơ Nghiên cứu'],
    languages: ['Tiếng Anh', 'Tiếng Đức', 'Tiếng Pháp', 'Tiếng Ý'],
    years: ['2023', '2024'],
  },
  {
    id: 'mba',
    label: 'Khoa Điều dưỡng - Hộ sinh',
    description: 'Điều dưỡng và chăm sóc sức khỏe',
    thesisTypes: ['Khóa luận Thạc sĩ', 'Báo cáo Nghiên cứu Tình huống'],
    languages: ['Tiếng Anh'],
    years: ['2024', '2025'],
  },
  {
    id: 'bsc-eng',
    label: 'Khoa Kỹ thuật Y học',
    description: 'Kỹ thuật xét nghiệm và hình ảnh y học',
    thesisTypes: ['Khóa luận Cử nhân', 'Báo cáo Đồ án'],
    languages: ['Tiếng Anh', 'Tiếng Đức'],
    years: ['2023', '2024', '2025'],
  },
];

export const REGULATIONS: Record<string, Record<string, RegulationSet>> = {
  'msc-cs': {
    '2024': {
      programme: 'msc-cs',
      year: '2024',
      summary: {
        paperSize: 'Khổ A4 (210 × 297 mm)',
        margins: '2,5 cm tất cả các cạnh',
        font: 'Times New Roman 12 pt nội dung / Arial 14 pt tiêu đề',
        lineSpacing: '1,5 dòng',
        headings: 'Arial đậm, đánh số (1, 1.1, 1.1.1)',
        pageNumbers: 'Giữa đáy trang, số La Mã (phần đầu) rồi số Ả Rập',
        captions: 'Arial 10 pt, căn giữa dưới hình / trên bảng',
      },
      rules: [
        { id: 'm-01', category: 'Lề trang', title: 'Lề trang', requirement: '2,5 cm tất cả các cạnh (trên, dưới, trái, phải)', source: '§3.1 Bố cục' },
        { id: 'f-01', category: 'Phông chữ', title: 'Phông chữ nội dung', requirement: 'Times New Roman, 12 pt', source: '§3.2 Kiểu chữ' },
        { id: 'f-02', category: 'Phông chữ', title: 'Phông chữ tiêu đề', requirement: 'Arial, 14 pt, đậm', source: '§3.2 Kiểu chữ' },
        { id: 'ls-01', category: 'Giãn dòng', title: 'Giãn dòng nội dung', requirement: '1,5 dòng', source: '§3.3 Giãn cách' },
        { id: 'h-01', category: 'Tiêu đề', title: 'Đánh số tiêu đề', requirement: 'Đánh số thập phân (1, 1.1, 1.1.1), tối đa 4 cấp', source: '§4.1 Tiêu đề' },
        { id: 'h-02', category: 'Tiêu đề', title: 'Viết hoa tiêu đề', requirement: 'Viết hoa câu cho tiêu đề', source: '§4.1 Tiêu đề' },
        { id: 'pn-01', category: 'Đánh số trang', title: 'Đánh số trang phần đầu', requirement: 'Số La Mã thường (i, ii, iii)', source: '§3.4 Phân trang' },
        { id: 'pn-02', category: 'Đánh số trang', title: 'Đánh số trang phần thân', requirement: 'Số Ả Rập, giữa đáy trang, bắt đầu từ 1', source: '§3.4 Phân trang' },
        { id: 'cap-01', category: 'Chú thích', title: 'Định dạng chú thích hình', requirement: '"Hình N: Tên" dưới hình, Arial 10 pt, căn giữa', source: '§5.2 Hình ảnh' },
        { id: 'cap-02', category: 'Chú thích', title: 'Định dạng chú thích bảng', requirement: '"Bảng N: Tên" trên bảng, Arial 10 pt, căn giữa', source: '§5.1 Bảng biểu' },
        { id: 'sec-01', category: 'Mục bắt buộc', title: 'Tóm tắt', requirement: 'Tóm tắt tiếng Anh ≤ 250 từ, trang i', source: '§2.1 Mục bắt buộc' },
        { id: 'sec-02', category: 'Mục bắt buộc', title: 'Mục lục', requirement: 'Mục lục tự động sinh kèm số trang', source: '§2.1 Mục bắt buộc' },
        { id: 'sec-03', category: 'Mục bắt buộc', title: 'Tài liệu tham khảo', requirement: 'Kiểu trích dẫn IEEE, theo thứ tự alphabet', source: '§6.1 Tài liệu tham khảo' },
        { id: 'sec-04', category: 'Mục bắt buộc', title: 'Tuyên bố tính gốc', requirement: 'Tuyên bố đã ký trên trang ii', source: '§2.2 Phần đầu' },
      ],
    },
    '2025': {
      programme: 'msc-cs',
      year: '2025',
      summary: {
        paperSize: 'Khổ A4 (210 × 297 mm)',
        margins: '3,0 cm trái, 2,5 cm các cạnh còn lại',
        font: 'Times New Roman 12 pt nội dung / Arial 14 pt tiêu đề',
        lineSpacing: '1,5 dòng',
        headings: 'Arial đậm, đánh số (1, 1.1, 1.1.1)',
        pageNumbers: 'Giữa đáy trang, số La Mã (phần đầu) rồi số Ả Rập',
        captions: 'Arial 10 pt, căn giữa dưới hình / trên bảng',
      },
      rules: [
        { id: 'm-01', category: 'Lề trang', title: 'Lề trang', requirement: '3,0 cm lề gáy (trái), 2,5 cm trên, dưới, phải', source: '§3.1 Bố cục (2025)' },
        { id: 'f-01', category: 'Phông chữ', title: 'Phông chữ nội dung', requirement: 'Times New Roman, 12 pt', source: '§3.2 Kiểu chữ' },
        { id: 'f-02', category: 'Phông chữ', title: 'Phông chữ tiêu đề', requirement: 'Arial, 14 pt, đậm', source: '§3.2 Kiểu chữ' },
        { id: 'ls-01', category: 'Giãn dòng', title: 'Giãn dòng nội dung', requirement: '1,5 dòng', source: '§3.3 Giãn cách' },
        { id: 'h-01', category: 'Tiêu đề', title: 'Đánh số tiêu đề', requirement: 'Đánh số thập phân (1, 1.1, 1.1.1), tối đa 4 cấp', source: '§4.1 Tiêu đề' },
        { id: 'pn-01', category: 'Đánh số trang', title: 'Đánh số trang phần đầu', requirement: 'Số La Mã thường (i, ii, iii)', source: '§3.4 Phân trang' },
        { id: 'pn-02', category: 'Đánh số trang', title: 'Đánh số trang phần thân', requirement: 'Số Ả Rập, giữa đáy trang, bắt đầu từ 1', source: '§3.4 Phân trang' },
        { id: 'cap-01', category: 'Chú thích', title: 'Định dạng chú thích hình', requirement: '"Hình N: Tên" dưới hình, Arial 10 pt, căn giữa', source: '§5.2 Hình ảnh' },
        { id: 'cap-02', category: 'Chú thích', title: 'Định dạng chú thích bảng', requirement: '"Bảng N: Tên" trên bảng, Arial 10 pt, căn giữa', source: '§5.1 Bảng biểu' },
        { id: 'sec-01', category: 'Mục bắt buộc', title: 'Tóm tắt', requirement: 'Tóm tắt tiếng Anh ≤ 250 từ, trang i', source: '§2.1 Mục bắt buộc' },
        { id: 'sec-02', category: 'Mục bắt buộc', title: 'Mục lục', requirement: 'Mục lục tự động sinh kèm số trang', source: '§2.1 Mục bắt buộc' },
        { id: 'sec-03', category: 'Mục bắt buộc', title: 'Tài liệu tham khảo', requirement: 'Kiểu trích dẫn IEEE, theo thứ tự alphabet', source: '§6.1 Tài liệu tham khảo' },
        { id: 'sec-04', category: 'Mục bắt buộc', title: 'Tuyên bố tính gốc', requirement: 'Tuyên bố đã ký trên trang ii', source: '§2.2 Phần đầu' },
        { id: 'sec-05', category: 'Mục bắt buộc', title: 'Danh mục từ viết tắt', requirement: 'Danh sách từ viết tắt theo alphabet sau mục lục', source: '§2.2 Phần đầu (mới 2025)' },
      ],
    },
  },
  'ma-hist': {
    '2024': {
      programme: 'ma-hist',
      year: '2024',
      summary: {
        paperSize: 'Khổ A4 (210 × 297 mm)',
        margins: '3,0 cm trái, 2,5 cm các cạnh còn lại',
        font: 'Garamond 12 pt nội dung / Garamond 14 pt tiêu đề',
        lineSpacing: '1,5 dòng',
        headings: 'Garamond đậm nghiêng, đánh số',
        pageNumbers: 'Phải trên, số Ả Rập xuyên suốt',
        captions: 'Garamond 10 pt nghiêng, căn trái',
      },
      rules: [
        { id: 'm-01', category: 'Lề trang', title: 'Lề trang', requirement: '3,0 cm trái (gáy), 2,5 cm các cạnh còn lại', source: '§3 Bố cục' },
        { id: 'f-01', category: 'Phông chữ', title: 'Phông chữ nội dung', requirement: 'EB Garamond, 12 pt', source: '§4 Kiểu chữ' },
        { id: 'ls-01', category: 'Giãn dòng', title: 'Giãn dòng nội dung', requirement: '1,5 dòng', source: '§5 Giãn cách' },
        { id: 'h-01', category: 'Tiêu đề', title: 'Đánh số tiêu đề', requirement: 'Đánh số thập phân, tối đa 3 cấp', source: '§6 Tiêu đề' },
        { id: 'sec-01', category: 'Mục bắt buộc', title: 'Tóm tắt', requirement: 'Tóm tắt bằng ngôn ngữ khóa luận, ≤ 300 từ', source: '§2 Các mục' },
        { id: 'sec-02', category: 'Mục bắt buộc', title: 'Phụ lục nguồn', requirement: 'Phụ lục nguồn sơ cấp', source: '§7 Nguồn' },
      ],
    },
  },
  'mba': {
    '2024': {
      programme: 'mba',
      year: '2024',
      summary: {
        paperSize: 'Khổ A4 (210 × 297 mm)',
        margins: '2,5 cm tất cả các cạnh',
        font: 'Calibri 11 pt nội dung / Calibri 16 pt tiêu đề',
        lineSpacing: '1,15 dòng',
        headings: 'Calibri đậm, đánh số',
        pageNumbers: 'Phải đáy trang, số Ả Rập',
        captions: 'Calibri 10 pt, căn giữa',
      },
      rules: [
        { id: 'm-01', category: 'Lề trang', title: 'Lề trang', requirement: '2,5 cm tất cả các cạnh', source: '§3 Bố cục' },
        { id: 'f-01', category: 'Phông chữ', title: 'Phông chữ nội dung', requirement: 'Calibri, 11 pt', source: '§4 Kiểu chữ' },
        { id: 'ls-01', category: 'Giãn dòng', title: 'Giãn dòng nội dung', requirement: '1,15 dòng', source: '§5 Giãn cách' },
        { id: 'sec-01', category: 'Mục bắt buộc', title: 'Tóm tắt điều hành', requirement: 'Tóm tắt điều hành ≤ 1 trang', source: '§2 Các mục' },
        { id: 'sec-02', category: 'Mục bắt buộc', title: 'Tài liệu tham khảo', requirement: 'APA phiên bản thứ 7', source: '§6 Tài liệu tham khảo' },
      ],
    },
    '2025': {
      programme: 'mba',
      year: '2025',
      summary: {
        paperSize: 'Khổ A4 (210 × 297 mm)',
        margins: '2,5 cm tất cả các cạnh',
        font: 'Calibri 11 pt nội dung / Calibri 16 pt tiêu đề',
        lineSpacing: '1,15 dòng',
        headings: 'Calibri đậm, đánh số',
        pageNumbers: 'Phải đáy trang, số Ả Rập',
        captions: 'Calibri 10 pt, căn giữa',
      },
      rules: [
        { id: 'm-01', category: 'Lề trang', title: 'Lề trang', requirement: '2,5 cm tất cả các cạnh', source: '§3 Bố cục' },
        { id: 'f-01', category: 'Phông chữ', title: 'Phông chữ nội dung', requirement: 'Calibri, 11 pt', source: '§4 Kiểu chữ' },
        { id: 'ls-01', category: 'Giãn dòng', title: 'Giãn dòng nội dung', requirement: '1,15 dòng', source: '§5 Giãn cách' },
        { id: 'sec-01', category: 'Mục bắt buộc', title: 'Tóm tắt điều hành', requirement: 'Tóm tắt điều hành ≤ 1 trang', source: '§2 Các mục' },
        { id: 'sec-02', category: 'Mục bắt buộc', title: 'Tài liệu tham khảo', requirement: 'APA phiên bản thứ 7', source: '§6 Tài liệu tham khảo' },
      ],
    },
  },
  'bsc-eng': {
    '2024': {
      programme: 'bsc-eng',
      year: '2024',
      summary: {
        paperSize: 'Khổ A4 (210 × 297 mm)',
        margins: '2,5 cm tất cả các cạnh (3,0 cm lề gáy)',
        font: 'Times New Roman 12 pt nội dung / Arial 13 pt tiêu đề',
        lineSpacing: '1,5 dòng',
        headings: 'Arial đậm, đánh số',
        pageNumbers: 'Giữa đáy trang, số Ả Rập',
        captions: 'Arial 10 pt, căn giữa',
      },
      rules: [
        { id: 'm-01', category: 'Lề trang', title: 'Lề trang', requirement: '2,5 cm tất cả các cạnh (3,0 cm lề gáy)', source: '§3 Bố cục' },
        { id: 'f-01', category: 'Phông chữ', title: 'Phông chữ nội dung', requirement: 'Times New Roman, 12 pt', source: '§4 Kiểu chữ' },
        { id: 'ls-01', category: 'Giãn dòng', title: 'Giãn dòng nội dung', requirement: '1,5 dòng', source: '§5 Giãn cách' },
        { id: 'sec-01', category: 'Mục bắt buộc', title: 'Nhiệm vụ đề tài', requirement: 'Trang nhiệm vụ đề tài chính thức', source: '§2 Các mục' },
        { id: 'sec-02', category: 'Mục bắt buộc', title: 'Tài liệu tham khảo', requirement: 'Kiểu trích dẫn IEEE', source: '§6 Tài liệu tham khảo' },
      ],
    },
  },
};

export function getRegulations(programme: string, year: string): RegulationSet {
  return REGULATIONS[programme]?.[year] ?? REGULATIONS['msc-cs']['2024'];
}

export const THESIS_TYPES: OptionDef[] = [
  { id: 'master', label: 'Khóa luận Thạc sĩ' },
  { id: 'bachelor', label: 'Khóa luận Cử nhân' },
  { id: 'dissertation', label: 'Luận văn' },
  { id: 'project', label: 'Báo cáo Đồ án' },
  { id: 'case-study', label: 'Báo cáo Nghiên cứu Tình huống' },
  { id: 'portfolio', label: 'Hồ sơ Nghiên cứu' },
];

export const LANGUAGES: OptionDef[] = [
  { id: 'en', label: 'Tiếng Anh' },
  { id: 'de', label: 'Tiếng Đức' },
  { id: 'fr', label: 'Tiếng Pháp' },
  { id: 'it', label: 'Tiếng Ý' },
];
