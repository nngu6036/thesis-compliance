import { Injectable, signal } from '@angular/core';

export type AppLanguage = 'vi' | 'en';
const LANGUAGE_KEY = 'thesis-guideline-language';

const VIETNAMESE: Record<string, string> = {
  'Hanoi Medical University': 'Trường Đại học Y Hà Nội',
  'Thesis Formatting Administration': 'Quản trị Định dạng Luận văn',
  'Guideline governance': 'Quản trị hướng dẫn',
  'Dashboard': 'Tổng quan', 'Guidelines': 'Hướng dẫn', 'Rule Profiles': 'Hồ sơ quy tắc',
  'Review Queue': 'Hàng đợi xét duyệt', 'Audit History': 'Lịch sử kiểm toán', 'Settings': 'Cài đặt',
  'Help & support': 'Trợ giúp và hỗ trợ', 'Academic Affairs': 'Phòng Đào tạo',
  'Administrator': 'Quản trị viên', 'Log out': 'Đăng xuất',
  'Demonstration data': 'Dữ liệu minh họa', 'API connected': 'Đã kết nối API',
  'Welcome back': 'Chào mừng trở lại', 'Sign in to your account': 'Đăng nhập vào tài khoản',
  'Use any username and password to access the demonstration.': 'Sử dụng tên đăng nhập và mật khẩu bất kỳ để truy cập bản minh họa.',
  'Username': 'Tên đăng nhập', 'Password': 'Mật khẩu', 'Enter your username': 'Nhập tên đăng nhập',
  'Enter your password': 'Nhập mật khẩu', 'Remember me': 'Ghi nhớ đăng nhập', 'Forgot password?': 'Quên mật khẩu?',
  'Sign in': 'Đăng nhập', 'Enter both a username and password.': 'Vui lòng nhập tên đăng nhập và mật khẩu.',
  'Need access? Contact your Academic Affairs administrator.': 'Cần quyền truy cập? Hãy liên hệ quản trị viên Phòng Đào tạo.',
  'Account recovery': 'Khôi phục tài khoản', 'Forgot password': 'Quên mật khẩu',
  'Reset your password': 'Đặt lại mật khẩu', 'Email address': 'Địa chỉ email',
  'Enter the email address associated with your account.': 'Nhập địa chỉ email được liên kết với tài khoản của bạn.',
  'Send reset instructions': 'Gửi hướng dẫn đặt lại', 'Back to sign in': 'Quay lại đăng nhập',
  'Request received': 'Đã nhận yêu cầu', 'Check your inbox': 'Kiểm tra hộp thư', 'Return to sign in': 'Quay lại đăng nhập',
  'Enter a valid email address.': 'Vui lòng nhập địa chỉ email hợp lệ.',
  'Administration overview': 'Tổng quan quản trị',
  'Manage the source documents that define every thesis-formatting rule.': 'Quản lý các tài liệu nguồn xác định mọi quy tắc định dạng luận văn.',
  'Upload guideline': 'Tải lên hướng dẫn', 'Recently updated': 'Cập nhật gần đây',
  'Guideline library': 'Thư viện hướng dẫn', 'View all': 'Xem tất cả', 'Next upload': 'Lần tải lên tiếp theo',
  'Readiness checklist': 'Danh sách kiểm tra sẵn sàng', 'Start guided upload': 'Bắt đầu tải lên có hướng dẫn',
  'Review queue': 'Hàng đợi xét duyệt', 'Open review queue': 'Mở hàng đợi xét duyệt',
  'Formatting Guidelines': 'Hướng dẫn Định dạng', 'Export index': 'Xuất danh mục',
  'Governed sources': 'Nguồn được quản lý', 'Recent guidelines': 'Hướng dẫn gần đây',
  'Search guidelines': 'Tìm kiếm hướng dẫn', 'Search title or programme': 'Tìm theo tiêu đề hoặc chương trình',
  'Before uploading': 'Trước khi tải lên', 'Source checklist': 'Danh sách kiểm tra nguồn',
  'Open guided upload': 'Mở trình tải lên có hướng dẫn',
  'Guided source entry': 'Nhập nguồn có hướng dẫn', 'Upload a formatting guideline': 'Tải lên hướng dẫn định dạng',
  'Authoritative source': 'Nguồn chính thức', 'Choose file': 'Chọn tệp', 'Guideline identity': 'Thông tin hướng dẫn',
  'Guideline title': 'Tiêu đề hướng dẫn', 'Programme': 'Chương trình', 'Thesis type': 'Loại luận văn',
  'Language': 'Ngôn ngữ', 'Version label': 'Nhãn phiên bản', 'Regulation year': 'Năm quy định',
  'Description': 'Mô tả', 'Ownership & review': 'Sở hữu và xét duyệt', 'Source owner': 'Đơn vị sở hữu nguồn',
  'Version notes': 'Ghi chú phiên bản', 'Draft summary': 'Tóm tắt bản nháp', 'Ready to create?': 'Sẵn sàng tạo?',
  'Create draft guideline': 'Tạo hướng dẫn nháp', 'Cancel': 'Hủy',
  'Human oversight': 'Giám sát của con người', 'Decision standard': 'Tiêu chuẩn quyết định',
  'Reviewer checklist': 'Danh sách kiểm tra của người xét duyệt', 'Review source': 'Xét duyệt nguồn',
  'Review queue is clear': 'Hàng đợi xét duyệt đã trống',
  'Downstream configuration': 'Cấu hình hạ nguồn', 'Active': 'Đang hoạt động', 'Draft': 'Bản nháp',
  'Browse guideline library': 'Duyệt thư viện hướng dẫn', 'Administration': 'Quản trị',
  'Operational defaults for guideline uploads, retention, and workflow governance.': 'Các thiết lập mặc định cho tải lên, lưu trữ và quy trình quản trị hướng dẫn.',
  'Upload policy': 'Chính sách tải lên', 'Retention policy': 'Chính sách lưu trữ',
  'Review governance': 'Quản trị xét duyệt', 'Save settings': 'Lưu cài đặt', 'Environment': 'Môi trường',
  'Storage status': 'Trạng thái lưu trữ', 'Traceability': 'Khả năng truy vết', 'Export log': 'Xuất nhật ký',
  'Search audit history': 'Tìm kiếm lịch sử kiểm toán', 'Search actor, action, or guideline': 'Tìm người thực hiện, hành động hoặc hướng dẫn',
  'Immutable application log': 'Nhật ký ứng dụng bất biến', 'Performed by': 'Thực hiện bởi',
  'Applicability': 'Phạm vi áp dụng', 'Guideline metadata': 'Siêu dữ liệu hướng dẫn',
  'Immutable history': 'Lịch sử bất biến', 'Source versions': 'Các phiên bản nguồn',
  'Download source': 'Tải nguồn', 'Add version': 'Thêm phiên bản', 'Workflow decision': 'Quyết định quy trình',
  'Submit for review': 'Gửi xét duyệt', 'Approve & publish': 'Phê duyệt và xuất bản',
  'Request changes': 'Yêu cầu chỉnh sửa', 'Archive version': 'Lưu trữ phiên bản',
  'Confirm workflow decision': 'Xác nhận quyết định quy trình', 'Confirm decision': 'Xác nhận quyết định',
  'English': 'English', 'Vietnamese': 'Tiếng Việt',
};

@Injectable({ providedIn: 'root' })
export class I18nService {
  private readonly languageState = signal<AppLanguage>(this.savedLanguage());
  readonly language = this.languageState.asReadonly();

  setLanguage(language: AppLanguage): void {
    localStorage.setItem(LANGUAGE_KEY, language);
    document.documentElement.lang = language;
    this.languageState.set(language);
  }

  translate(value: string): string { return this.languageState() === 'vi' ? (VIETNAMESE[value] ?? value) : value; }

  private savedLanguage(): AppLanguage {
    const saved = localStorage.getItem(LANGUAGE_KEY);
    const language: AppLanguage = saved === 'en' ? 'en' : 'vi';
    document.documentElement.lang = language;
    return language;
  }
}
