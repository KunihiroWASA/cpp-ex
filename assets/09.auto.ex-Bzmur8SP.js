var e=`
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {30, 59, 76, 16, 61, 8, 30, 0, 68, 39};
    int max = nums.at(0);
    int min = nums.at(0);
    int sum = 0;
    for (const auto& e : nums) {
        if (max < e) {
            max = e;
        }
        if (min > e) {
            min = e;
        }
        sum += e;
    }

    cout << "最大値：" << max << endl;
    cout << "最小値：" << min << endl;
    cout << "平均値：" << static_cast<double>(sum) / nums.size() << endl;
    return 0;
}
`;export{e as default};